import { useState, useEffect } from "react";
import socket from "./socket";
import Login from "./Login";

function App() {
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    socket.on("message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });
  }, []);

  const sendMessage = () => {
    if (!text.trim()) return;
    const message = {
      user: user.username,
      text,
    };
    socket.emit("sendMessage", message);
    setText("");
  };

  if (!user) return <Login onLogin={setUser} />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 p-4 font-sans">
      <h2 className="text-3xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 animate-pulse mb-6 drop-shadow-md">
        Welcome {user.username}
      </h2>

      <div className="bg-white rounded-xl shadow-xl h-96 overflow-y-auto border p-4 max-w-3xl mx-auto mb-4">
        {messages.map((msg, i) => (
          <div key={i} className="mb-2">
            <span className="font-semibold text-purple-600">{msg.user}:</span>{" "}
            <span className="text-gray-700">{msg.text}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-2 max-w-3xl mx-auto">
        <input
          className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
          placeholder="Type your message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg transition duration-200"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default App;
