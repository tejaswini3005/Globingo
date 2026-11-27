const mongoose = require("mongoose");

const ChatSchema = new mongoose.Schema({
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
  text: { type: String, required: true }, // original text
  translatedText: { type: String },    
  languageFrom: String,
  languageTo: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Chat", ChatSchema);
