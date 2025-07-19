const express = require('express');
const router = express.Router();
const { getCommentsByProject, addComment } = require('../controllers/commentController');
const authenticateToken = require('../middleware/authMiddleware');

router.get('/:projectId', authenticateToken, getCommentsByProject);
router.post('/:projectId', authenticateToken, addComment);

module.exports = router;
