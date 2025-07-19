// userRoutes.js
const express = require('express');
const router = express.Router();
const { getAllStudents } = require('../controllers/userController');
const verifyToken = require('../middleware/verifyToken');

router.get('/students', verifyToken, getAllStudents);

module.exports = router;

const { getProfile, updateProfile } = require('../controllers/userController');
const authenticateToken = require('../middleware/authMiddleware');

const { getMyProfile, updateMyProfile } = require('../controllers/userController');
router.get('/me', authenticateToken, getMyProfile);
router.put('/me', authenticateToken, updateMyProfile);

const { getAllFaculty } = require('../controllers/userController');
router.get('/faculty', authenticateToken, getAllFaculty);

const { getAllStudents } = require('../controllers/userController');
router.get('/students', authenticateToken, getAllStudents);

router.get('/students', verifyToken, async (req, res) => {
  const students = await User.find({ role: 'student' }).select('_id name');
  res.json(students);
});

router.get('/faculties', verifyToken, async (req, res) => {
  const faculty = await User.find({ role: 'faculty' }).select('_id name');
  res.json(faculty);
});

