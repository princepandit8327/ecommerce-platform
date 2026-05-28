const express = require('express');
const router = express.Router();
const { updateStock, deleteProduct } = require('../controllers/adminController');
const auth = require('../middleware/authMiddleware');

// admin-only check (simple)
const isAdmin = (req, res, next) => {
  if (!req.user || !req.user.isAdmin) return res.status(403).json({ message: 'Admin only' });
  next();
};

router.put('/product/:id', auth, isAdmin, updateStock);
router.delete('/product/:id', auth, isAdmin, deleteProduct);

module.exports = router;
