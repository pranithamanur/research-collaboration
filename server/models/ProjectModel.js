const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  domain: {
    type: String,
    required: true
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  approved: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  files: [{ filename: String, path: String, uploadedAt: { type: Date, default: Date.now } }],
  messages: [
  {
    sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    senderRole: { type: String, enum: ['student', 'professor'], required: true },
    senderName: String,
    content: String,
    timestamp: { type: Date, default: Date.now }
  }
]
});


module.exports = mongoose.models.Project || mongoose.model('Project', projectSchema);
