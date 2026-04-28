const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'blogger_secret_key_2024';

const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
};

const authMiddleware = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1] || req.headers['token'];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  const decoded = verifyToken(token);
  if (!decoded) return res.status(401).json({ message: 'Invalid or expired token' });
  req.user = decoded;
  next();
};

module.exports = { generateToken, verifyToken, authMiddleware };
