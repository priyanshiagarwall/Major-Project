import { configureGenkit } from '@genkit-ai/core';
import { googleAI } from '@genkit-ai/googleai';

// Initialize Genkit with Google AI
export const ai = configureGenkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-2.0-flash', // Updated to stable version string
});