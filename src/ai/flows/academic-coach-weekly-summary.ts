'use server';

/**
 * @fileOverview A weekly summary AI agent for academic timetable. This flow
 * generates a natural language summary of the student's weekly timetable,
 * highlighting key upcoming events and potential time conflicts.
 *
 * - academicCoachProvidesWeeklySummary - A function that generates the weekly summary.
 * - AcademicCoachProvidesWeeklySummaryInput - The input type for the academicCoachProvidesWeeklySummary function.
 * - AcademicCoachProvidesWeeklySummaryOutput - The return type for the academicCoachProvidesWeeklySummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AcademicCoachProvidesWeeklySummaryInputSchema = z.object({
  timetableData: z
    .string()
    .describe(
      'The student timetable data as a string.  Should be structured such that each line represents a single class.  The format should be: Day, Time, Subject, Location.  Example: Monday, 9:00-10:00, Calculus, Room 101' // Corrected the typo here
    ),
});
export type AcademicCoachProvidesWeeklySummaryInput = z.infer<
  typeof AcademicCoachProvidesWeeklySummaryInputSchema
>;

const AcademicCoachProvidesWeeklySummaryOutputSchema = z.object({
  weeklySummary: z
    .string()
    .describe(
      'A natural language summary of the student weekly timetable, highlighting key upcoming events and potential time conflicts.'
    ),
});
export type AcademicCoachProvidesWeeklySummaryOutput = z.infer<
  typeof AcademicCoachProvidesWeeklySummaryOutputSchema
>;

export async function academicCoachProvidesWeeklySummary(
  input: AcademicCoachProvidesWeeklySummaryInput
): Promise<AcademicCoachProvidesWeeklySummaryOutput> {
  return academicCoachProvidesWeeklySummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'academicCoachProvidesWeeklySummaryPrompt',
  input: {schema: AcademicCoachProvidesWeeklySummaryInputSchema},
  output: {schema: AcademicCoachProvidesWeeklySummaryOutputSchema},
  prompt: `You are an AI academic coach. You will generate a natural language summary of the student's weekly timetable, highlighting key upcoming events and potential time conflicts.

Timetable Data:
{{timetableData}}`,
});

const academicCoachProvidesWeeklySummaryFlow = ai.defineFlow(
  {
    name: 'academicCoachProvidesWeeklySummaryFlow',
    inputSchema: AcademicCoachProvidesWeeklySummaryInputSchema,
    outputSchema: AcademicCoachProvidesWeeklySummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
