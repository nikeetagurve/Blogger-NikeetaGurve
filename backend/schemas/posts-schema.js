const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, required: true },
  status:      { type: String, default: 'active', enum: ['active', 'inactive', 'published', 'draft'] },
  cat_id:      { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  auth_id:     { type: mongoose.Schema.Types.ObjectId, ref: 'Author' },
  created:     { type: Date, default: Date.now }
});

module.exports = postSchema;
