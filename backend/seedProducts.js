
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const products = [
  {
    name: "Little Dream Dress",
    price: 29.99,
    oldPrice: 39.99,
    category: "Girls",
    badge: "New",
    emoji: "👗",
  },
  {
    name: "Classic Kids T-Shirt",
    price: 15.99,
    oldPrice: 20.99,
    category: "Boys",
    badge: "Popular",
    emoji: "👕",
  },
  {
    name: "Cute Baby Outfit",
    price: 24.99,
    oldPrice: 32.99,
    category: "Baby",
    badge: "New",
    emoji: "👶",
  },
  {
    name: "Little Star Sneakers",
    price: 45.99,
    oldPrice: 55.99,
    category: "Shoes",
    badge: "Sale",
    emoji: "👟",
  },
];

async function seedProducts() {
  try {
    await connectDB();

    for (const product of products) {
      await Product.updateOne(
        { name: product.name },
        { $set: product },
        { upsert: true, runValidators: true }
      );

      console.log(`Saved: ${product.name}`);
    }

    console.log("All four SOLLI KIDS products are saved!");
  } catch (error) {
    console.error("Product seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();
