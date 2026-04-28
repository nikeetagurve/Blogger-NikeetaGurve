const mongoose = require('mongoose');
const categorySchema = require('../schemas/category-schema');
module.exports = mongoose.model('Category', categorySchema);
