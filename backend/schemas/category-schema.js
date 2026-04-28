const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  cat_name: { type: String, required: true },
  cat_desc: { type: String },
  status:   { type: String, default: 'active', enum: ['active', 'inactive'] },
  created:  { type: Date, default: Date.now }
});

module.exports = categorySchema;
