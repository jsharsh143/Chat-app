const express = require('express');
const router = express.Router();
const Message = require('../models/message');

// POST /api/messages
router.post('/', async (req, res) => {
  const { chatId, senderId, text } = req.body;

  const message = await Message.create({
    chat: chatId,
    sender: senderId,
    text,
  });

  res.json(message);
});


// GET /api/messages/:chatId
router.get('/:chatId', async (req, res) => {
  const { chatId } = req.params;

  try {
    const messages = await Message.find({ chat: chatId })
      .populate("sender", "username") // get sender's username
      .sort({ timestamp: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

module.exports = router;
