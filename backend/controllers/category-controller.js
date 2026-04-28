const { getAllCategories, createCategory, updateCategory, deleteCategory } = require('../model/category-model');

const getCats = async (req, res) => {
  try {
    const cats = await getAllCategories();
    res.json(cats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addCat = async (req, res) => {
  try {
    const cat = await createCategory(req.body);
    res.status(201).json({ message: 'Category created', cat });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const editCat = async (req, res) => {
  try {
    const cat = await updateCategory(req.params.cid, req.body);
    res.json({ message: 'Category updated', cat });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const removeCat = async (req, res) => {
  try {
    await deleteCategory(req.params.cid);
    res.json({ message: 'Category deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getCats, addCat, editCat, removeCat };
