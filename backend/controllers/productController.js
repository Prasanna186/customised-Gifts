const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

// Create product
exports.createProduct = asyncHandler(async (req, res) => {
  const { title, description, price, images, category, variants } = req.body;
  const product = new Product({ title, description, price, images, category, variants });
  await product.save();
  res.status(201).json(product);
});

// Get all products
exports.getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({}).sort({ createdAt: -1 });
  res.json(products);
});

// Get single product
exports.getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) res.json(product);
  else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// Update product
exports.updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404); throw new Error('Product not found');
  }
  const { title, description, price, images, category, variants } = req.body;
  product.title = title || product.title;
  product.description = description || product.description;
  product.price = price || product.price;
  product.images = images || product.images;
  product.category = category || product.category;
  product.variants = variants || product.variants;
  const updated = await product.save();
  res.json(updated);
});

// Delete product
exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) { res.status(404); throw new Error('Product not found'); }
  await product.remove();
  res.json({ message: 'Product removed' });
});
