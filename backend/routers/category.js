const express = require('express');
const router = express.Router();
const { getCats, addCat, editCat, removeCat } = require('../controllers/category-controller');

router.get('/catlist', getCats);
router.post('/addcat', addCat);
router.put('/updatecat/:cid', editCat);
router.delete('/deletecat/:cid', removeCat);

module.exports = router;
