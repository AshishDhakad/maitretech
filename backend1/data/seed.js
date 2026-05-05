const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("../models/Product");
const connectDB = require("../config/db");

dotenv.config();

const products = [
  {
    name: "Hamburger",
    price: 200,
    image: "/uploads/burger.jpeg",
  },
  {
    name: "Fries",
    price: 100,
    image: "/uploads/fries.jpeg",
  },
  {
    name: "Coke",
    price: 50,
    image: "../uploads/coke.jpeg",
  },
  {
    name: "Pepsi",
    price: 50,
    image: "/uploads/pepsi.jpeg",
  },
];

const seedProducts = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("✅ Products seeded successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  }
};

seedProducts();
