const express = require('express');
const router = express.Router();
const { list, get, create } = require('../controllers/productController');
const auth = require('../middleware/authMiddleware');

router.get('/', list);
router.get('/:id', get);
router.post('/', auth, create);

module.exports = router;
