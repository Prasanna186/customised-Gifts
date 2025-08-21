// backend/server.js
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const Product = require("./models/Product");
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Serve images from backend/public/images at http://localhost:5000/images/...
app.use("/images", express.static(path.join(__dirname, "public/images")));

app.get("/", (_req, res) => res.send("API is running..."));

// Mongo
mongoose
  .connect(process.env.MONGO_URI, { dbName: "pictogifts" })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

/**
 * Seed products
 * Visit once: http://localhost:5000/api/seed
 * Make sure the files listed below exist in backend/public/images
 */
app.get("/api/seed", async (_req, res) => {
  try {
    await Product.deleteMany();

    const products = [
      {
        name: "Custom Mug",
        coverImage: "/images/custom-mugs-1.jpg",
        images: [
          "/images/custom-mugs-1.jpg",
          "/images/custom-mugs-2.jpg",
          "/images/custom-mugs-3.jpg",
        ],
        price: 299,
        description:
          "Personalized to perfection, our custom mugs let you showcase your unique style and make every sip special. Perfect for gifts, branding, or daily use.",
      },
      {
        name: "Photo Frame",
        coverImage: "/images/custom-frame-1.jpg",
        images: [
          "/images/custom-frame-1.jpg",
          "/images/custom-frame-2.jpg",
          "/images/custom-frame-3.jpg",
        ],
        price: 299,
        description:
          "Capture your memories in style with our custom photo frames. Perfect for displaying your favorite moments, these frames add a personal touch to any space.",
      },
      {
        name: "Personalized T-Shirt",
        coverImage: "/images/custom-tshirt-1.jpg",
        images: [
          "/images/custom-tshirt-1.jpg",
          "/images/custom-tshirt-2.jpg",
          "/images/custom-tshirt-3.jpg",
        ],
        price: 699,
        description:
          "Express yourself with our personalized t-shirts. Choose your design, add your text, and wear your creativity proudly. Perfect for events, gifts, or everyday wear.",
      },
      {
        name: "Customized Pen with Name",
        coverImage: "/images/custom-pen-1.jpg",
        images: [
          "/images/custom-pen-1.jpg",
          "/images/custom-pen-2.jpg",
          "/images/custom-pen-3.jpg",
        ],
        price: 199,
        description:
          "Elegant and functional, our customized pens are perfect for adding a personal touch to your writing. Engrave your name or a special message for a unique gift.",
      },
      {
        name: "Customized Water Bottle with Photo",
        coverImage: "/images/custom-bottle-1.jpg",
        images: [
          "/images/custom-bottle-1.jpg",
          "/images/custom-bottle-2.jpg",
          "/images/custom-bottle-3.jpg",
        ],
        price: 999,
        description:
          "Stay hydrated in style with our customized water bottles. Add your favorite photo or design to make it uniquely yours. Perfect for workouts, travel, or daily use.",
      },
      {
        name: "Custom Greeting Card",
        coverImage: "/images/custom-greeting-1.jpg",
        images: [
          "/images/custom-greeting-1.jpg",
          "/images/custom-greeting-2.jpg",
          "/images/custom-greeting-3.jpg",
        ],
        price: 149,
        description:
          "Send heartfelt messages with our custom greeting cards. Personalize with your own design or message to make every occasion special, from birthdays to anniversaries.",
      },
      {
        name: "Customized Cushion",
        coverImage: "/images/custom-pillow-1.jpg",
        images: [
          "/images/custom-pillow-1.jpg",
          "/images/custom-pillow-2.jpg",
          "/images/custom-pillow-3.jpg",
        ],
        price: 349,
        description:
          "Add comfort and style to your home with our customized cushions. Choose your fabric, design, and size to create a unique piece that complements your decor.",
      },
      {
        name: "Custom Phone Case",
        coverImage: "/images/custom-phone-1.jpg",
        images: [
          "/images/custom-phone-1.jpg",
          "/images/custom-phone-2.jpg",
          "/images/custom-phone-3.jpg",
        ],
        price: 349,
        description:
          "Protect your phone in style with our custom phone cases. Personalize with your favorite images or designs to make a statement while keeping your device safe.",
      },
      {
        name: "Personalized Keychain",
        coverImage: "/images/custom-keychain-1.jpg",
        images: [
          "/images/custom-keychain-1.jpg",
          "/images/custom-keychain-2.jpg",
          "/images/custom-keychain-3.jpg",
        ],
        price: 129,
        description:
          "Keep your keys organized with our personalized keychains. Add your name, initials, or a special date for a unique accessory that’s both practical and stylish.",
      },
      {
        name: "Custom Tote Bag",
        coverImage: "/images/custom-bag-1.jpg",
        images: [
          "/images/custom-bag-1.jpg",
          "/images/custom-bag-2.jpg",
          "/images/custom-bag-3.jpg",
        ],
        price: 249,
        description:
          "Carry your essentials in style with our custom tote bags. Personalize with your design or logo for a unique accessory that’s perfect for shopping, work, or everyday use.",
      },
    ];

    const created = await Product.insertMany(products);
    res.json({ inserted: created.length, products: created });
  } catch (err) {
    console.error("Seed error:", err);
    res.status(500).json({ message: err.message });
  }
});

// APIs
app.get("/api/products", async (_req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    console.error("Fetch products error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/api/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error("Fetch single product error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
