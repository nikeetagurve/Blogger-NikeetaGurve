const { getAllAuthors, createAuthor, updateAuthor, deleteAuthor } = require('../model/Auther-model');

const getAuthors = async (req, res) => {
  try {
    const authors = await getAllAuthors();
    res.json(authors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addAuthor = async (req, res) => {
  try {
    const author = await createAuthor(req.body);
    res.status(201).json({ message: 'Author created', author });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const editAuthor = async (req, res) => {
  try {
    const author = await updateAuthor(req.params.cid, req.body);
    res.json({ message: 'Author updated', author });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const removeAuthor = async (req, res) => {
  try {
    await deleteAuthor(req.params.cid);
    res.json({ message: 'Author deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAuthors, addAuthor, editAuthor, removeAuthor };
