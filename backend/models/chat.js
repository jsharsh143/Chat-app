const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({
  // can be empty if you're only using 1 global chat
});

module.exports = mongoose.model("Chat", chatSchema);
