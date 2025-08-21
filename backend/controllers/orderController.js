const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');

// Create order
exports.createOrder = asyncHandler(async (req, res) => {
  const { user, items, shippingAddress, totalPrice } = req.body;
  const order = new Order({ user, items, shippingAddress, totalPrice });
  await order.save();
  res.status(201).json(order);
});

// Get orders for a user
exports.getUserOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.params.userId }).populate('items.product');
  res.json(orders);
});

// Get order by id
exports.getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('items.product');
  if (!order) { res.status(404); throw new Error('Order not found'); }
  res.json(order);
});
