const express = require('express');
const router = express.Router();
const { getPosts, addPost, editPost, removePost } = require('../controllers/post-controller');

router.get('/posts', getPosts);
router.post('/addpost', addPost);
router.put('/updatepost/:cid', editPost);
router.delete('/deletepost/:cid', removePost);

module.exports = router;
