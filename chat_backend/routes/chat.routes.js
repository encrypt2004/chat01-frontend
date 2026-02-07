const express = require("express");
const Message = require("../models/Message");
const auth = require("../middleware/auth");

const router = express.Router();

// Send Message
router.post("/send", auth, async (req, res) => {
  const { receiverId, text } = req.body;

  const msg = await Message.create({
    sender: req.userId,
    receiver: receiverId,
    text
  });

  res.json(msg);
});

// Get Chats between two users
router.get("/:friendId", auth, async (req, res) => {
  const myId = req.userId;
  const friendId = req.params.friendId;

  const chats = await Message.find({
    $or: [
      { sender: myId, receiver: friendId },
      { sender: friendId, receiver: myId }
    ]
  }).sort({ createdAt: 1 });

  res.json(chats);
});

module.exports = router;
