// src/app/api/genkit/[...slug]/route.ts
import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';
import { createNextApiHandler } from '@genkit-ai/next';

// Initialize Genkit and plugins
genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-2.0-flash',
});

// Export the Next.js API handler
export const { GET, POST } = createNextApiHandler();
