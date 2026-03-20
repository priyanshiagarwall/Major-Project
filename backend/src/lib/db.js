import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb+srv://harshitaydu1c_db_user:MajorProject@cluster0.6xat9vy.mongodb.net/';
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("Error in connecting to MongoDB", error);
    // Don't exit the process, just log the error
    console.log("Server will continue running without database connection");
  }
};
