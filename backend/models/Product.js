// backend/models/Product.js
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    coverImage: { type: String, required: true }, // e.g. "/images/custom-mugs-1.jpg"
    images: [{ type: String, required: true }],   // array of "/images/..." strings
    price: { type: Number, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
