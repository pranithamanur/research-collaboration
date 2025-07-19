const Project = require('../models/projectModel');
const User = require('../models/userModel');

exports.getDashboardStats = async (req, res) => {
  try {
    const [totalProjects, approvedProjects, pendingProjects, totalUsers] = await Promise.all([
      Project.countDocuments(),
      Project.countDocuments({ approved: true }),
      Project.countDocuments({ approved: false }),
      User.countDocuments()
    ]);

    res.json({
      totalProjects,
      approvedProjects,
      pendingProjects,
      totalUsers
    });
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ message: 'Failed to load stats' });
  }
};
