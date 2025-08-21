const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

const products = [
  {
    name: "Custom Mug",
    image: "https://via.placeholder.com/300x300.png?text=Custom+Mug",
    price: 9.99,
    description: "A mug you can customize with your own text and images.",
  },
  {
    name: "Photo Frame",
    image: "https://via.placeholder.com/300x300.png?text=Photo+Frame",
    price: 14.99,
    description: "Elegant frame for your memorable photos.",
  },
  {
    name: "Personalized T-Shirt",
    image: "https://via.placeholder.com/300x300.png?text=T-Shirt",
    price: 19.99,
    description: "Custom printed t-shirt with your chosen design.",
  },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("✅ Data seeded");
    process.exit();
  })
  .catch((err) => console.error(err));
