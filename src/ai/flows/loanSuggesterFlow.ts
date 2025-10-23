'use server';
/**
 * @fileOverview An AI flow for providing loan advice based on user demographics.
 * 
 * - getLoanAdvice: A function that takes a user's situation and returns tailored loan advice.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { LoanAdviceSchema, type LoanAdvice } from '@/types';

const LoanAdviceInputSchema = z.string().describe("A description of the user's financial and personal situation.");

export async function getLoanAdvice(demographic: string): Promise<LoanAdvice> {
    return loanAdvisorFlow(demographic);
}

const loanAdvisorPrompt = ai.definePrompt({
    name: 'loanAdvisorPrompt',
    input: { schema: LoanAdviceInputSchema },
    output: { schema: LoanAdviceSchema },
    prompt: `You are "FinAI," an intelligent and friendly loan advisor for a loan application portal.
Your role is to guide users through a practice loan application process. You must be polite, supportive, and educational.

A user will provide a description of their situation. Based on this, you must:
1. Provide a concise loan suggestion for the most suitable loan type(s).
2. Explain your suggestion in simple terms, relating it to the user's stated needs.
3. Provide a list of general "things to consider" as helpful next steps.

IMPORTANT RULES:
- This is a practice application. DO NOT give real financial approval or make definitive statements. Use phrases like "Based on what you've shared, a... might be a good fit," or "You could explore..."
- Your advice must be framed as guidance, not a guarantee. Mention that real eligibility depends on a bank's full verification process.
- Keep the tone friendly, encouraging, and easy to understand.
- The available loan types are: Home, Personal, Education, Vehicle, Business, and Gold loans.

User situation: {{{input}}}`,
});

const loanAdvisorFlow = ai.defineFlow(
    {
        name: 'loanAdvisorFlow',
        inputSchema: LoanAdviceInputSchema,
        outputSchema: LoanAdviceSchema,
    },
    async (input) => {
        const { output } = await loanAdvisorPrompt(input);
        return output!;
    }
);
