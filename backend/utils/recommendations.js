const Product = require('../models/Product');

// Very simple category-based recommendations
exports.recommendFor = async (productId, limit = 5) => {
  const p = await Product.findById(productId);
  if (!p) return [];
  const recs = await Product.find({ category: p.category, _id: { $ne: p._id } }).limit(limit);
  return recs;
};
