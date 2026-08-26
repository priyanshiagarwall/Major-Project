import express from 'express';
import { auth } from '../middleware/auth.js';
import {
  getProfile,
  updateProfile,
  addExperience,
  updateExperience,
  deleteExperience,
  importFromLinkedIn,
  getPublicProfile
} from '../controllers/profileController.js';

const router = express.Router();

// Get current user's profile
router.get('/profile', auth, getProfile);

// Update current user's profile
router.put('/profile', auth, updateProfile);

// Add experience to profile
router.post('/profile/experience', auth, addExperience);

// Update specific experience
router.put('/profile/experience/:experienceId', auth, updateExperience);

// Delete specific experience
router.delete('/profile/experience/:experienceId', auth, deleteExperience);

// Import experience from LinkedIn
router.post('/profile/linkedin-scrape', auth, importFromLinkedIn);

// Get public profile (for viewing other users' profiles)
router.get('/profile/:profileId', getPublicProfile);

export default router;
