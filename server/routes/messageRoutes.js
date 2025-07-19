const express = require('express');
const router = express.Router();

const auth = require('../middleware/authMiddleware'); // ✅ Make sure this path is correct
const { getMessages, sendMessage } = require('../controllers/messageController'); // ✅ FIXED: sendMessage

router.get('/:projectId', auth, getMessages);
router.post('/:projectId', auth, sendMessage); // ✅ FIXED: sendMessage

module.exports = router;
