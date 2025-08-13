// src/ai/flows/suggest-visualizations.ts
'use server';

/**
 * @fileOverview An AI agent that suggests culturally relevant visualizations and interpretations of loan data.
 *
 * - suggestVisualizations - A function that handles the suggestion of visualizations.
 * - SuggestVisualizationsInput - The input type for the suggestVisualizations function.
 * - SuggestVisualizationsOutput - The return type for the suggestVisualizations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestVisualizationsInputSchema = z.object({
  language: z
    .string()
    .describe('The language of the user.'),
  demographic: z
    .string()
    .describe('The target demographic of the user.'),
  loanData: z.string().describe('The loan data to be visualized.'),
});
export type SuggestVisualizationsInput = z.infer<
  typeof SuggestVisualizationsInputSchema
>;

const SuggestVisualizationsOutputSchema = z.object({
  visualizationSuggestion: z
    .string()
    .describe(
      'A suggestion for a culturally relevant visualization of the loan data.'
    ),
  interpretationSuggestion: z
    .string()
    .describe(
      'A suggestion for a culturally relevant interpretation of the loan data.'
    ),
});
export type SuggestVisualizationsOutput = z.infer<
  typeof SuggestVisualizationsOutputSchema
>;

export async function suggestVisualizations(
  input: SuggestVisualizationsInput
): Promise<SuggestVisualizationsOutput> {
  return suggestVisualizationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestVisualizationsPrompt',
  input: {schema: SuggestVisualizationsInputSchema},
  output: {schema: SuggestVisualizationsOutputSchema},
  prompt: `You are an AI assistant that suggests culturally relevant visualizations and interpretations of loan data for users in specific regions.

  Based on the selected language, target demographic, and loan data, suggest culturally relevant visualizations and interpretations of the loan data.

  Language: {{{language}}}
  Demographic: {{{demographic}}}
  Loan Data: {{{loanData}}}

  Consider cultural norms, values, and preferences when suggesting visualizations and interpretations.

  Return the visualizationSuggestion and interpretationSuggestion in a JSON format.
  `,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_NONE',
      },
    ],
  },
});

const suggestVisualizationsFlow = ai.defineFlow(
  {
    name: 'suggestVisualizationsFlow',
    inputSchema: SuggestVisualizationsInputSchema,
    outputSchema: SuggestVisualizationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
