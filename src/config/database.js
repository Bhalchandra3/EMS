// src/config/database.js

import mongoose from "mongoose";
import { env } from "./env.js";

export const connectDatabase = async () => {
  try {
    await mongoose.connect(env.mongoUri);

    console.log("=================================");
    console.log("Connecting to:", env.mongoUri);
    console.log("=================================");
    console.log("✅ MongoDB Connected");
    console.log(`📦 Database: ${mongoose.connection.name}`);
    console.log("=================================");
  } catch (error) {
    console.error("=================================");
    console.error("❌ MongoDB Connection Failed");
    console.error(error);
    console.error("=================================");

    process.exit(1);
  }
};
