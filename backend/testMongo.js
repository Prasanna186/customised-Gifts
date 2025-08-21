const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
async function testConnection() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connection successful");
    process.exit(0); // Exit with success
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1); // Exit with failure
  }
}

testConnection();
