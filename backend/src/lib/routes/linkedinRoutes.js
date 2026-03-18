import express from 'express';
import { fetchLinkedInProfile } from '../controllers/linkedinController.js';

const router = express.Router();

router.post('/fetch-profile', fetchLinkedInProfile);

export default router;