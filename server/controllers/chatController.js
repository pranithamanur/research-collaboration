// controllers/chatController.js
const Chat = require('../models/chatModel');
const Project = require('../models/projectModel');

exports.getChatByProject = async (req, res) => {
  const { projectId } = req.params;

  try {
    const chat = await Chat.findOne({ projectId }).populate('messages.sender', 'name role');
    if (!chat) return res.json({ messages: [] });
    res.json(chat.messages);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.sendMessage = async (req, res) => {
  const { projectId } = req.params;
  const { message } = req.body;
  const userId = req.user.id; // Assume auth middleware sets req.user

  try {
    let chat = await Chat.findOne({ projectId });

    if (!chat) {
      chat = new Chat({ projectId, messages: [] });
    }

    chat.messages.push({ sender: userId, message });
    await chat.save();

    const updatedChat = await Chat.findById(chat._id).populate('messages.sender', 'name role');
    res.json(updatedChat.messages);
  } catch (err) {
    res.status(500).json({ message: 'Error sending message' });
  }
};
