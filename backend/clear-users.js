import mongoose from 'mongoose';
import User from './src/lib/models/User.js';
import 'dotenv/config';

async function clearUsers() {
    try {
        await mongoose.connect('mongodb+srv://harshitaydu1c_db_user:MajorProject@cluster0.6xat9vy.mongodb.net/');
        console.log('Connected to MongoDB');

        // Delete all users
        const result = await User.deleteMany({});
        console.log(`Deleted ${result.deletedCount} users`);

        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

clearUsers();
