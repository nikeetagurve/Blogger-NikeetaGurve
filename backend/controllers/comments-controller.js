const { getAllComments, createComment, updateComment, deleteComment } = require('../model/comment-model');

const getComments = async (req, res) => {
  try {
    const comments = await getAllComments();
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addComment = async (req, res) => {
  try {
    const comment = await createComment(req.body);
    res.status(201).json({ message: 'Comment created', comment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const editComment = async (req, res) => {
  try {
    const comment = await updateComment(req.params.cid, req.body);
    res.json({ message: 'Comment updated', comment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const removeComment = async (req, res) => {
  try {
    await deleteComment(req.params.cid);
    res.json({ message: 'Comment deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getComments, addComment, editComment, removeComment };
