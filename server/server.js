const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic test route
app.get('/', (req, res) => {
  res.send('Server is running. Use /api routes.');
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/university-collab', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('✅ MongoDB connected');

  // Only start server after DB is connected
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
}).catch((err) => {
  console.error('❌ MongoDB connection failed:', err.message);
});

// Serve uploaded files statically
app.use('/uploads', express.static('uploads'));

// Load routes
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const adminRoutes = require('./routes/adminRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/admin', adminRoutes);

const fileRoutes = require('./routes/fileRoutes');
app.use('/api/files', fileRoutes);
app.use('/uploads', express.static('uploads')); // Serve uploaded files

const commentRoutes = require('./routes/commentRoutes');
app.use('/api/comments', commentRoutes);

//const messageRoutes = require('./routes/messageRoutes');


const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

