const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: 'senderRole'
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: 'receiverRole'
    },
    senderRole: {
      type: String,
      required: true,
      enum: ['Student', 'Professor']
    },
    receiverRole: {
      type: String,
      required: true,
      enum: ['Student', 'Professor']
    },
    message: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Chat', chatSchema);
