import mongoose from "mongoose";
import { Product } from "./models/product.models.js";
import dotenv from "dotenv";

dotenv.config();

const products = [
  {
    name: "Premium Whey Protein Powder",
    description: "High-quality whey protein powder for muscle recovery and growth. Contains 25g of protein per serving.",
    price: 49.99,
    category: "Supplements",
    stock: 100,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
    brand: "FitLife",
    rating: 4.5,
    reviews: 128
  },
  {
    name: "Yoga Mat Premium",
    description: "Non-slip yoga mat with excellent cushioning for all your yoga and fitness needs.",
    price: 39.99,
    category: "Equipment",
    stock: 50,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400",
    brand: "ZenFit",
    rating: 4.3,
    reviews: 89
  },
  {
    name: "Adjustable Dumbbells Set",
    description: "Complete set of adjustable dumbbells from 5-50 lbs for home workouts.",
    price: 299.99,
    category: "Equipment",
    stock: 25,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
    brand: "PowerMax",
    rating: 4.7,
    reviews: 203
  },
  {
    name: "Fitness Resistance Bands",
    description: "Set of 5 resistance bands with different strengths for full-body workouts.",
    price: 24.99,
    category: "Equipment",
    stock: 75,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
    brand: "FlexPro",
    rating: 4.2,
    reviews: 156
  },
  {
    name: "Compression Sports Bra",
    description: "High-support compression sports bra for women during intense workouts.",
    price: 34.99,
    category: "Apparel",
    stock: 60,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
    brand: "ActiveWear",
    rating: 4.4,
    reviews: 92
  },
  {
    name: "Smart Fitness Watch",
    description: "Advanced fitness tracker with heart rate monitoring, GPS, and workout analytics.",
    price: 199.99,
    category: "Wearables",
    stock: 30,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
    brand: "TechFit",
    rating: 4.6,
    reviews: 178
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(`${process.env.DB_URI}/${process.env.DB_NAME}`);
    console.log("Connected to MongoDB");

    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products");

    // Insert new products
    await Product.insertMany(products);
    console.log("Products seeded successfully");

    // Close connection
    await mongoose.connection.close();
    console.log("Database connection closed");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};
