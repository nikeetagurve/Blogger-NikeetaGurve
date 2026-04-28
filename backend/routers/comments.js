const express = require('express');
const router = express.Router();
const { getComments, addComment, editComment, removeComment } = require('../controllers/comments-controller');

router.get('/commentsdata', getComments);
router.post('/addcomment', addComment);
router.put('/updatecomment/:cid', editComment);
router.delete('/deletecomment/:cid', removeComment);

module.exports = router;
