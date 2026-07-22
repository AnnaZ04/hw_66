const mongoose = require("mongoose");

async function connectDatabase() {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      console.log("MONGODB_URI is not set. MongoDB connection skipped.");
      return;
    }

    await mongoose.connect(mongoUri);

    console.log("MongoDB connected successfully.");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
  }
}

module.exports = connectDatabase;