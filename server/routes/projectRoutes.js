const express = require('express');
const router = express.Router();
const {
  createProject,
  getAllProjects,
  approveProject,
  applyToProject,
  deleteProject,
  getProfessorProjects,
  getStudentProjects,
  getPendingApplications,
  approveStudent,
  handleApplicationDecision,
  sendMessageToProject,
  getProjectMessages,
  getOtherApprovedProjects
} = require('../controllers/projectController');

const authenticateToken = require('../middleware/authMiddleware');

// CREATE a project
router.post('/', authenticateToken, createProject);

// GET all projects (admin/faculty use)
router.get('/', authenticateToken, getAllProjects);

// GET student’s own projects
router.get('/student', authenticateToken, getStudentProjects);

// GET other users’ approved projects (for students)
router.get('/approved/others', authenticateToken, getOtherApprovedProjects);

// GET pending applications (faculty)
router.get('/applications', authenticateToken, getPendingApplications);

// POST decision on student project (approve/reject)
router.post('/applications/:id', authenticateToken, handleApplicationDecision);

// POST to approve a project (alternate route)
router.post('/approve', authenticateToken, approveProject);

// PUT approval by project ID
router.put('/:id/approve', authenticateToken, approveProject);

// GET messages for a project
router.get('/:projectId/messages', authenticateToken, getProjectMessages);

// POST a message to a project
router.post('/:projectId/messages', authenticateToken, sendMessageToProject);

module.exports = router;
// DELETE project by ID (only allowed for the student who created it)
router.delete('/:id', authenticateToken, deleteProject);
