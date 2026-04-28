const { getAllUsers, getUserByEmail, createUser, deleteUser } = require('../model/user-model');
const { generateToken, verifyToken } = require('../helpers/auth');
const md5 = require('md5');

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await getUserByEmail(email);
    if (!user) return res.status(401).json({ message: 'Invalid email or password' });
    if (user.password !== md5(password)) return res.status(401).json({ message: 'Invalid email or password' });
    const token = generateToken({ id: user._id, email: user.email });
    res.json({ message: 'Login successful', token, user: { id: user._id, email: user.email, first_name: user.first_name } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addUser = async (req, res) => {
  try {
    const user = await createUser(req.body);
    res.status(201).json({ message: 'User created', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getUser = async (req, res) => {
  try {
    const users = await getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const verify = async (req, res) => {
  try {
    const token = req.headers['token'] || req.headers['authorization']?.split(' ')[1];
    const decoded = verifyToken(token);
    if (!decoded) return res.status(401).json({ message: 'Invalid token' });
    res.json({ message: 'Token valid', user: decoded });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const logout = (req, res) => {
  res.json({ message: 'Logged out successfully' });
};

const removeUser = async (req, res) => {
  try {
    await deleteUser(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { login, addUser, getUser, verify, logout, removeUser };
