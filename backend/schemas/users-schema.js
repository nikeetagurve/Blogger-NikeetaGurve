const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  first_name: { type: String, required: true },
  last_name:  { type: String, required: true },
  email:      { type: String, required: true, unique: true },
  phone:      { type: String },
  password:   { type: String, required: true },
  status:     { type: String, default: 'active', enum: ['active', 'inactive'] },
  created:    { type: Date, default: Date.now }
});

module.exports = userSchema;
