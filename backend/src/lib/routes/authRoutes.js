import express from 'express';
import { register, login } from '../controllers/authController.js';
const router = express.Router();

// Registration endpoint - handles both student and alumni
router.post('/register', register);

// Login endpoint with strict role validation
router.post('/login', login);

export default router;