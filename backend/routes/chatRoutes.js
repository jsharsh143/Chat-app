const express = require("express");
const Message = require("../models/message");
const router = express.Router();

// GET all messages
router.get("/", async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

// POST new message
router.post("/", async (req, res) => {
  const { user, text } = req.body;
  try {
    const message = new Message({ user, text });
    await message.save();
    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ error: "Failed to send message" });
  }
});

module.exports = router;
