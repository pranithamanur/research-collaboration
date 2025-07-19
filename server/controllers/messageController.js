const Message = require('../models/messageModel');
const User = require('../models/userModel');
const { getMessages, sendMessage } = require('../controllers/messageController');


// GET messages for a project
exports.getMessages = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) return res.status(404).json({ message: 'Project not found' });

    const userId = req.user.id;
    const isOwner = project.student.toString() === userId;
    const isProfessor = project.professor?.toString() === userId;

    if (!isOwner && !isProfessor) {
      return res.status(403).json({ message: 'You are not authorized to view this chat.' });
    }

    const messages = await Message.find({ projectId: req.params.projectId }).sort({ timestamp: 1 });
    res.status(200).json(messages);
  } catch (err) {
    console.error('Get messages error:', err);
    res.status(500).json({ message: 'Failed to load messages' });
  }
};


// POST a new message
exports.sendMessage = async (req, res) => {
  try {
    const { projectId, content } = req.body;

    if (!content || !projectId) {
      return res.status(400).json({ message: 'Missing content or projectId' });
    }

    const message = new Message({
      sender: req.user.id,
      project: projectId,
      content
    });

    await message.save();
    res.status(201).json(message);
  } catch (err) {
    console.error('Send message error:', err);
    res.status(500).json({ message: 'Failed to send message' });
  }
};

