import mongoose from 'mongoose';
import User from './src/lib/models/User.js';
import 'dotenv/config';

async function debugUserCreation() {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://harshitaydu1c_db_user:MajorProject@cluster0.6xat9vy.mongodb.net/');
        console.log('Connected to MongoDB');

        // Try to create a simple user without password hashing
        const userData = {
            name: 'Test User',
            email: 'test@example.com',
            password: 'password123',
            role: 'student'
        };

        console.log('Creating user with data:', userData);

        const user = new User(userData);
        console.log('User object created:', user);

        // Try to save without triggering password hashing
        user.password = 'password123';
        console.log('Password set directly');

        const savedUser = await user.save();
        console.log('User saved successfully:', savedUser);

        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        console.error('Full error:', error);
        process.exit(1);
    }
}

debugUserCreation();
