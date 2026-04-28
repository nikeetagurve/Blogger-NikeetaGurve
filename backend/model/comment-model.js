const Comment = require('../models/comment');

const getAllComments = async () => {
  return await Comment.find().populate('post_id', 'title');
};

const createComment = async (data) => {
  const comment = new Comment(data);
  return await comment.save();
};

const updateComment = async (id, data) => {
  return await Comment.findByIdAndUpdate(id, data, { new: true });
};

const deleteComment = async (id) => {
  return await Comment.findByIdAndDelete(id);
};

module.exports = { getAllComments, createComment, updateComment, deleteComment };
