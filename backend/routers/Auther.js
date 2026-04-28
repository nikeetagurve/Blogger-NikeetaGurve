const express = require('express');
const router = express.Router();
const { getAuthors, addAuthor, editAuthor, removeAuthor } = require('../controllers/Auther-controller');

router.get('/authlist', getAuthors);
router.post('/addauth', addAuthor);
router.put('/updateauth/:cid', editAuthor);
router.delete('/deleteauth/:cid', removeAuthor);

module.exports = router;
