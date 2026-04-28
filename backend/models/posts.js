const mongoose = require('mongoose');
const postSchema = require('../schemas/posts-schema');
module.exports = mongoose.model('Post', postSchema);
