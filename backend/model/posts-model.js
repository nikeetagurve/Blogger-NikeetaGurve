const Post = require('../models/posts');

const getAllPosts = async () => {
  return await Post.find().populate('cat_id', 'cat_name').populate('auth_id', 'first_name last_name');
};

const createPost = async (data) => {
  const post = new Post(data);
  return await post.save();
};

const updatePost = async (id, data) => {
  return await Post.findByIdAndUpdate(id, data, { new: true });
};

const deletePost = async (id) => {
  return await Post.findByIdAndDelete(id);
};

module.exports = { getAllPosts, createPost, updatePost, deletePost };
