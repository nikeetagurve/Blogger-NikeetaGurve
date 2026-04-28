const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  comment: { type: String, required: true },
  subject: { type: String },
  status:  { type: String, default: 'pending', enum: ['approved', 'pending', 'rejected'] },
  post_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' },
  created: { type: Date, default: Date.now }
});

module.exports = commentSchema;
