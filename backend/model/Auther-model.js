const Author = require('../models/author');

const getAllAuthors = async () => {
  return await Author.find();
};

const createAuthor = async (data) => {
  const author = new Author(data);
  return await author.save();
};

const updateAuthor = async (id, data) => {
  return await Author.findByIdAndUpdate(id, data, { new: true });
};

const deleteAuthor = async (id) => {
  return await Author.findByIdAndDelete(id);
};

module.exports = { getAllAuthors, createAuthor, updateAuthor, deleteAuthor };
