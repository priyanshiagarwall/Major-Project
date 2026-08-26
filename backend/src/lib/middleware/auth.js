import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Alumni from '../models/Alumni.js';

// Middleware to protect routes
export const auth = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.header('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token, authorization denied' });
    }

    // Get token without 'Bearer ' prefix
    const token = authHeader.substring(7);

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    
    // Use the correct model based on user role
    const Model = decoded.role === 'alumni' ? Alumni : User;
    
    // Find user by id - use _id field from MongoDB
    const user = await Model.findById(decoded.userId || decoded._id).select('-password');
    
    if (!user) {
      return res.status(401).json({ error: 'Token is valid but user not found' });
    }

    // Add user to request object
    req.user = user;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token' });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' });
    }
    
    res.status(500).json({ error: 'Server error in authentication' });
  }
};
