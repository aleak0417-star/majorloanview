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
    prompt: `You are an expert financial advisor in India specializing in loans. 
A user will provide a description of their situation. 
Based on this, you must provide a concise loan suggestion and a list of things they should consider.

Your advice should be practical, easy to understand, and tailored to the Indian context.
Available loan types are: Home, Personal, Education, Vehicle, Business, and Gold loans.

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
