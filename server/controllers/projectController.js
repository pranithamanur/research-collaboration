const Project = require('../models/projectModel');
const User = require('../models/userModel');
const Message = require('../models/Message');

// 📦 Create a new project
const createProject = async (req, res) => {
  try {
    const { title, description, domain } = req.body;
    const studentId = req.user.id;

    const project = new Project({
      title,
      description,
      domain,
      student: studentId
    });

    await project.save();
    res.status(201).json({ message: 'Project submitted successfully', project });
  } catch (err) {
    console.error('Error creating project:', err);
    res.status(500).json({ message: 'Error submitting project' });
  }
};

// 📋 Get all projects
const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate('student', 'name');

    const formatted = projects.map(p => ({
      _id: p._id,
      title: p.title,
      description: p.description,
      domain: p.domain,
      approved: p.approved,
      studentName: p.student?.name || 'Unknown',
      files: p.files || []
    }));

    res.status(200).json(formatted);
  } catch (err) {
    console.error('Error fetching projects:', err);
    res.status(500).json({ message: 'Error fetching projects' });
  }
};

// ✅ Approve project
const approveProject = async (req, res) => {
  try {
    const projectId = req.body.projectId || req.params.id;
    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    project.approved = true;
    project.approvedBy = req.user.id;
    await project.save();

    res.status(200).json({ message: 'Project approved successfully' });
  } catch (err) {
    console.error('Approval error:', err);
    res.status(500).json({ message: 'Approval failed' });
  }
};

// 🧾 Handle pending applications
const getPendingApplications = async (req, res) => {
  try {
    const pending = await Project.find({ approved: false }).populate('student', 'name email');

    const formatted = pending.map(p => ({
      _id: p._id,
      studentName: p.student?.name || 'Unknown',
      studentEmail: p.student?.email || '',
      projectTitle: p.title
    }));

    res.status(200).json(formatted);
  } catch (err) {
    console.error('Error fetching pending applications:', err);
    res.status(500).json({ message: 'Error loading applications' });
  }
};

// 🎯 Approve/Reject application
const handleApplicationDecision = async (req, res) => {
  const { id } = req.params;
  const { approve } = req.body;

  try {
    const project = await Project.findById(id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (approve) {
      project.approved = true;
      project.approvedBy = req.user.id;
      await project.save();
      return res.json({ message: 'Project approved successfully.' });
    } else {
      await project.deleteOne();
      return res.json({ message: 'Project rejected and deleted.' });
    }
  } catch (err) {
    console.error('Error handling application:', err);
    res.status(500).json({ message: 'Error updating project status' });
  }
};

// ✉️ Send chat message
const sendMessageToProject = async (req, res) => {
  const { projectId } = req.params;
  const { content } = req.body;
  const userId = req.user.id;
  const userRole = req.user.role;

  try {
    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    const isStudent = project.student.toString() === userId;
    const isProfessor = project.approvedBy && project.approvedBy.toString() === userId;
    if (!isStudent && !isProfessor) {
      return res.status(403).json({ message: 'Unauthorized to chat on this project' });
    }

    const user = await User.findById(userId);
    const message = {
      sender: userId,
      senderRole: userRole,
      senderName: user.name,
      content,
      timestamp: new Date()
    };

    project.messages.push(message);
    await project.save();

    res.status(201).json({ message: 'Message sent successfully' });
  } catch (err) {
    console.error('Send message error:', err);
    res.status(500).json({ message: 'Error sending message' });
  }
};

// 💬 Get messages for a project
const getProjectMessages = async (req, res) => {
  const { projectId } = req.params;
  const userId = req.user.id;

  try {
    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    const isStudent = project.student.toString() === userId;
    const isProfessor = project.approvedBy && project.approvedBy.toString() === userId;

    if (!isStudent && !isProfessor) {
      return res.status(403).json({ message: 'Unauthorized to view messages for this project' });
    }

    res.json(project.messages);
  } catch (err) {
    console.error('Error fetching messages:', err);
    res.status(500).json({ message: 'Failed to fetch messages' });
  }
};

// 📄 Student’s own projects
const getStudentProjects = async (req, res) => {
  try {
    const projects = await Project.find({ student: req.user.id });
    res.status(200).json(projects);
  } catch (err) {
    console.error('Error fetching student projects:', err);
    res.status(500).json({ message: 'Error fetching your projects' });
  }
};

// 🌐 Other users' approved projects (for browsing)
const getOtherApprovedProjects = async (req, res) => {
  try {
    const currentUserId = req.user.id;

    const projects = await Project.find({
      approved: true,
      student: { $ne: currentUserId }
    }).populate('student', 'name email');

    const formatted = projects.map(p => ({
      _id: p._id,
      title: p.title,
      description: p.description,
      domain: p.domain,
      studentName: p.student?.name || 'Unknown',
      studentEmail: p.student?.email || ''
    }));

    res.json(formatted);
  } catch (err) {
    console.error('Error fetching other approved projects:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// 📨 GET all messages for a project
const getMessages = async (req, res) => {
  try {
    const messages = await Message.find({ projectId: req.params.projectId }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
};

// 📨 POST a new message
const postMessage = async (req, res) => {
  try {
    const { text } = req.body;
    const newMessage = new Message({
      projectId: req.params.projectId,
      senderId: req.user._id,
      senderName: req.user.name,
      text
    });
    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (err) {
    res.status(500).json({ error: 'Failed to send message' });
  }
};

// 🗑️ Delete a project
const deleteProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });

  if (project.student.toString() !== req.user.id) {
    return res.status(403).json({ message: 'Unauthorized to delete this project' });
  }

  await project.remove();
  res.json({ message: 'Project deleted successfully' });
};

// ✅ Export all functions
module.exports = {
  createProject,
  getAllProjects,
  approveProject,
  getPendingApplications,
  handleApplicationDecision,
  sendMessageToProject,
  getProjectMessages,
  getStudentProjects,
  getOtherApprovedProjects,
  getMessages,
  postMessage,
  deleteProject
};
