import { ai } from '../services/aiService.js'; // The genkit.js we made earlier
import { z } from 'zod';

export const matchMentors = async (req, res) => {
  try {
    const { menteeProfile, numberOfSuggestions = 3 } = req.body;

    if (!menteeProfile) {
      return res.status(400).json({ error: "Mentee profile is required" });
    }

    // Define the flow logic directly in the controller or a service
    const prompt = `You are an expert mentor matching system. Given the profile of a mentee, suggest potential mentors.
    Mentee Profile: ${menteeProfile}
    Provide ${numberOfSuggestions} mentor suggestions. Return just names, one name per line.`;

    const result = await ai.generate(prompt);
    const suggestions = result.text().split('\n').filter(name => name.trim() !== "");

    res.json({ mentorSuggestions: suggestions });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "Failed to match mentors" });
  }
};