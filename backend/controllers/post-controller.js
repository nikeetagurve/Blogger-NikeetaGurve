const { getAllPosts, createPost, updatePost, deletePost } = require('../model/posts-model');

const getPosts = async (req, res) => {
  try {
    const posts = await getAllPosts();
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addPost = async (req, res) => {
  try {
    const post = await createPost(req.body);
    res.status(201).json({ message: 'Post created', post });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const editPost = async (req, res) => {
  try {
    const post = await updatePost(req.params.cid, req.body);
    res.json({ message: 'Post updated', post });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const removePost = async (req, res) => {
  try {
    await deletePost(req.params.cid);
    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getPosts, addPost, editPost, removePost };
