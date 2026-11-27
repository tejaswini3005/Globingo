const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Use the MONGODB_URI from your .env file
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    // Exit process with failure
    process.exit(1);
  }
};

module.exports = connectDB;