import mongoose from 'mongoose';
import 'dotenv/config';

async function testConnection() {
    try {
        const mongoUri = 'mongodb+srv://harshitaydu1c_db_user:MajorProject@cluster0.6xat9vy.mongodb.net/';
        console.log('MONGO_URI:', mongoUri);
        await mongoose.connect(mongoUri);
        console.log('Connected to MongoDB successfully');
        process.exit(0);
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
}

testConnection();
