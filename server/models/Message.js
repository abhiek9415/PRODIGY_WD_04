const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
    sender: String,
    receiver: String, // username or room name
    room: String,
    content: String,
    type: { type: String, default: "text" },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Message", MessageSchema);
