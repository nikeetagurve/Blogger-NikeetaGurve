const mongoose = require('mongoose');
const authorSchema = require('../schemas/auther-schema');
module.exports = mongoose.model('Author', authorSchema);
