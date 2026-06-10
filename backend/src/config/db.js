const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log('🔍 MONGO_URI:', process.env.MONGO_URI); // Debug line
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected for StackCart Career");
  } catch (error) {
    console.log("❌ Mongo Connection Error:");
    console.log(error);
    process.exit(1);
  }
};
module.exports = connectDB;   // 👈 YE LINE MOST IMPORTANT
