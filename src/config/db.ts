import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      console.warn("MONGO_URI not set. Skipping MongoDB connection.");
      return;
    }
    await mongoose.connect(uri);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err);
    console.warn("⚠️  Server starting without MongoDB. Check IP whitelist on MongoDB Atlas or fix MONGO_URI.");
  }
};

export default connectDB;
