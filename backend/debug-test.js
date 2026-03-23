import User from './src/lib/models/User.js';
import mongoose from 'mongoose';
import 'dotenv/config';

async function testUserCreation() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const user = await User.create({
            name: 'Debug User',
            email: 'debug@example.com',
            password: 'password123',
            role: 'student'
        });
        
        console.log('User created successfully:', user);
        process.exit(0);
    } catch (error) {
        console.error('Error creating user:', error);
        process.exit(1);
    }
}

testUserCreation();
