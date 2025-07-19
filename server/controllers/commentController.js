const Comment = require('../models/comment');
const User = require('../models/userModel');

// GET /api/comments/:projectId - Fetch all comments for a project
exports.getCommentsByProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const comments = await Comment.find({ projectId })
      .populate('userId', 'name role')
      .sort({ timestamp: 1 });

    res.status(200).json(comments);
  } catch (err) {
    console.error('Error fetching comments:', err);
    res.status(500).json({ message: 'Error fetching comments' });
  }
};

// POST /api/comments/:projectId - Add a new comment
exports.addComment = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { message } = req.body;
    const userId = req.user.id;

    if (!message || message.trim() === '') {
      return res.status(400).json({ message: 'Message cannot be empty' });
    }

    const comment = new Comment({ projectId, userId, message });
    await comment.save();

    res.status(201).json({ message: 'Comment added successfully', comment });
  } catch (err) {
    console.error('Error adding comment:', err);
    res.status(500).json({ message: 'Error adding comment' });
  }
};
