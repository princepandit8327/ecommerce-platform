let stripe = null;
if (process.env.STRIPE_SECRET) {
  stripe = require('stripe')(process.env.STRIPE_SECRET);
}
const Order = require('../models/Order');
const Product = require('../models/Product');

exports.createCheckout = async (req, res) => {
  const { items } = req.body; // [{ productId, quantity }]
  try {
    const line_items = [];
    let total = 0;
    for (const it of items) {
      const p = await Product.findById(it.productId);
      if (!p) return res.status(400).json({ message: 'Invalid product' });
      const amount = Math.round(p.price * 100);
      line_items.push({ price_data: { currency: 'usd', product_data: { name: p.name }, unit_amount: amount }, quantity: it.quantity });
      total += p.price * it.quantity;
    }

    if (process.env.STRIPE_SECRET) {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items,
        mode: 'payment',
        success_url: process.env.SUCCESS_URL || 'http://localhost:3000/success',
        cancel_url: process.env.CANCEL_URL || 'http://localhost:3000/cancel',
      });
      res.json({ sessionId: session.id });
    } else {
      // Fallback: create order locally
      const order = await Order.create({ user: req.user ? req.user._id : null, items: items.map(i => ({ product: i.productId, quantity: i.quantity })), total });
      res.json({ orderId: order._id });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
