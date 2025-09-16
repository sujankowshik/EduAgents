// src/ai/flows/mock-interview-live-feedback.ts
'use server';

/**
 * @fileOverview Provides live AI feedback on mock interview answers.
 *
 * - mockInterviewLiveFeedback - A function that handles the live feedback process during a mock interview.
 * - MockInterviewLiveFeedbackInput - The input type for the mockInterviewLiveFeedback function.
 * - MockInterviewLiveFeedbackOutput - The return type for the mockInterviewLiveFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MockInterviewLiveFeedbackInputSchema = z.object({
  question: z.string().describe('The current interview question.'),
  answer: z.string().describe('The student\'s answer to the question.'),
  resume: z.string().describe('The student\'s resume as text.'),
  jobDescription: z.string().describe('The job description for the target role.'),
});
export type MockInterviewLiveFeedbackInput = z.infer<
  typeof MockInterviewLiveFeedbackInputSchema
>;

const MockInterviewLiveFeedbackOutputSchema = z.object({
  feedback: z.string().describe('AI feedback on the answer.'),
  followUpQuestion: z.string().describe('A relevant follow-up question.'),
});
export type MockInterviewLiveFeedbackOutput = z.infer<
  typeof MockInterviewLiveFeedbackOutputSchema
>;

export async function mockInterviewLiveFeedback(
  input: MockInterviewLiveFeedbackInput
): Promise<MockInterviewLiveFeedbackOutput> {
  return mockInterviewLiveFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mockInterviewLiveFeedbackPrompt',
  input: {schema: MockInterviewLiveFeedbackInputSchema},
  output: {schema: MockInterviewLiveFeedbackOutputSchema},
  prompt: `You are an AI interview coach providing live feedback during a mock interview.

  Context:
  The student is interviewing for a role described by the following job description:
  {{jobDescription}}
  The student has the following resume:
  {{resume}}

  Question:
  {{question}}

  Answer:
  {{answer}}

  Provide constructive feedback on the student\'s answer, focusing on clarity, relevance, and completeness. Suggest specific improvements.
  Also, generate a relevant follow-up question to further assess the candidate\'s skills and experience.
  Keep the feedback concise and actionable.
  `,
});

const mockInterviewLiveFeedbackFlow = ai.defineFlow(
  {
    name: 'mockInterviewLiveFeedbackFlow',
    inputSchema: MockInterviewLiveFeedbackInputSchema,
    outputSchema: MockInterviewLiveFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
