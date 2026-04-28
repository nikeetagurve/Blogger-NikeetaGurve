const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema({
  first_name: { type: String, required: true },
  last_name:  { type: String, required: true },
  email:      { type: String, required: true },
  phone:      { type: Number },
  status:     { type: String, default: 'active', enum: ['active', 'inactive'] },
  created:    { type: Date, default: Date.now }
});

module.exports = authorSchema;
