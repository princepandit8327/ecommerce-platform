const express = require('express');
const router = express.Router();
const { createCheckout } = require('../controllers/cartController');
const auth = require('../middleware/authMiddleware');

router.post('/checkout', auth, createCheckout);

module.exports = router;
