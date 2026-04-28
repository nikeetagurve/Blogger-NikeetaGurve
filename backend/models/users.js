const mongoose = require('mongoose');
const userSchema = require('../schemas/users-schema');
module.exports = mongoose.model('User', userSchema);
