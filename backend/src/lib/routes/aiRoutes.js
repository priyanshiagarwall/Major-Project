import express from 'express';
import { matchMentors } from '../controllers/aiController.js';

const router = express.Router();

/**
 * @route   POST /api/ai/match-mentors
 * @desc    Get mentor suggestions based on mentee profile using Google Gemini
 * @access  Private (You can add auth middleware here later)
 */
router.post('/match-mentors', matchMentors);

export default router;