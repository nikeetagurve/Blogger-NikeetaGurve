const express = require('express');
const router = express.Router();
const { login, addUser, getUser, verify, logout, removeUser } = require('../controllers/user-controller');

router.post('/login', login);
router.post('/adduser', addUser);
router.get('/getuser', getUser);
router.post('/verify', verify);
router.post('/logout', logout);
router.delete('/deleteuser/:id', removeUser);

module.exports = router;
