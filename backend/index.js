const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const connectDB = require("./db");
const Message = require("./models/message");
require("dotenv").config();

// Express & Socket Setup
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // frontend URL
    credentials: true,
  },
});

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Mount Routes
const userRoutes = require("./routes/userRoutes");
const chatRoutes = require("./routes/chatRoutes");
const messageRoutes = require("./routes/messageRoutes");

app.use("/api/users", userRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/messages", messageRoutes);

// Test API
app.get("/", (req, res) => {
  res.send("API is working ✅");
});

// Socket.io Real-time Chat
io.on("connection", (socket) => {
  console.log("✅ A user connected:", socket.id);

  // When user joins
  socket.on("join", (name) => {
    console.log(`${name} joined the chat.`);
    io.emit("message", { user: "System", text: `${name} has joined the chat.` });
  });

  // When user sends message
  socket.on("sendMessage", async (data) => {
    const { user, text } = data;

    // Save message to MongoDB
    try {
      const newMessage = new Message({ user, text });
      await newMessage.save();
    } catch (err) {
      console.error("❌ Error saving message:", err);
    }

    // Emit user's message to everyone
    io.emit("message", { user, text });

    // Simple Rule-based AI Bot Response
    const lower = text.toLowerCase();
    if (["help", "support", "hi", "hello"].some(keyword => lower.includes(keyword))) {
      const botReply = {
        user: "AI Bot 🤖",
        text: "How can I assist you?",
      };

      // Save bot reply to DB
      try {
        const botMessage = new Message(botReply);
        await botMessage.save();
      } catch (err) {
        console.error("❌ Error saving bot message:", err);
      }

      // Emit bot message
      io.emit("message", botReply);
    }
  });

  // When user disconnects
  socket.on("disconnect", () => {
    console.log("❌ A user disconnected:", socket.id);
    io.emit("message", { user: "System", text: "A user has left the chat." });
  });
});

// Start server
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
