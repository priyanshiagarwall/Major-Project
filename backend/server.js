import express from 'express';
import cors from 'cors'; // Install this: npm install cors
import "dotenv/config";
import { connectDB } from './src/lib/db.js';

// Route Imports
import linkedinRoutes from './src/lib/routes/linkedinRoutes.js';
import authRoutes from './src/lib/routes/authRoutes.js';
import aiRoutes from './src/lib/routes/aiRoutes.js'; // You can add this later
import alumniRoutes from './src/lib/routes/alumniRoutes.js';
import jobRoutes from './src/lib/routes/jobRoutes.js';
import profileRoutes from './src/lib/routes/profileRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000; // Fallback to 5000 if .env is missing

// 1. Middleware
app.use(cors()); // Allows your frontend (localhost:5173) to talk to backend
app.use(express.json()); // Essential: Lets you read req.body

// 2. Route Middlewares
app.use('/api/linkedin', linkedinRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/alumni', alumniRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api', profileRoutes);

// 3. Health Check (Optional)
app.get('/', (req, res) => res.send('AlumniLink API is running...'));

// 4. Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    connectDB();
});