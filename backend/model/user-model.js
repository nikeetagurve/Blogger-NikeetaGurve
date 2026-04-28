const User = require('../models/users');
const md5 = require('md5');

const getAllUsers = async () => {
  return await User.find({}, { password: 0 });
};

const getUserByEmail = async (email) => {
  return await User.findOne({ email });
};

const createUser = async (data) => {
  const user = new User({ ...data, password: md5(data.password) });
  return await user.save();
};

const updateUser = async (id, data) => {
  if (data.password) data.password = md5(data.password);
  return await User.findByIdAndUpdate(id, data, { new: true });
};

const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};

module.exports = { getAllUsers, getUserByEmail, createUser, updateUser, deleteUser };
