const Category = require('../models/category');

const getAllCategories = async () => {
  return await Category.find();
};

const createCategory = async (data) => {
  const cat = new Category(data);
  return await cat.save();
};

const updateCategory = async (id, data) => {
  return await Category.findByIdAndUpdate(id, data, { new: true });
};

const deleteCategory = async (id) => {
  return await Category.findByIdAndDelete(id);
};

module.exports = { getAllCategories, createCategory, updateCategory, deleteCategory };
