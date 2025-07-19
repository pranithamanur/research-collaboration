const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'professor', 'admin'], required: true },
  university: { type: String },
  bio: { type: String },
  interests: [String],
  profilePicture: { type: String } // Optional (can be URL or file path)
});

module.exports = mongoose.model('User', userSchema);
