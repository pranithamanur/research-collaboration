const path = require('path');
const fs = require('fs');

exports.uploadFile = (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

  res.status(200).json({
    message: 'File uploaded successfully',
    file: req.file.filename
  });
};

exports.getProjectFiles = (req, res) => {
  const { projectId } = req.params;
  const dir = path.join(__dirname, '..', 'uploads', projectId);

  if (!fs.existsSync(dir)) {
    return res.status(200).json([]);
  }

  const files = fs.readdirSync(dir);
  res.status(200).json(files);
};
