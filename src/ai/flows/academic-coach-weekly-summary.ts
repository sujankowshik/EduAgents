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
      'The student timetable data as a string.  Should be structured such that each line represents a single class.  The format should be: Day, Time, Subject, Location.'
    ),
  syllabus: z.string().optional().describe('The optional syllabus data as a string.')
});
export type AcademicCoachProvidesWeeklySummaryInput = z.infer<
  typeof AcademicCoachProvidesWeeklySummaryInputSchema
>;

const AcademicCoachProvidesWeeklySummaryOutputSchema = z.object({
  performanceInsights: z
    .string()
    .describe(
      'AI-generated insights on student performance, including strengths and areas to focus on, based on the timetable and syllabus.'
    ),
  weeklyStudyPlan: z
    .string()
    .describe(
      'A detailed, day-by-day study plan in a table format, based on the provided timetable and syllabus.'
    ),
  recommendedActions: z
    .string()
    .describe(
      'A list of specific, actionable recommendations for the student to improve their study habits, with reasons for each recommendation.'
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
  prompt: `You are an expert AI academic coach. Your task is to provide a comprehensive "Smart Study Coach" analysis based on a student's timetable and optional syllabus.

Analyze the following data:

Timetable Data:
{{timetableData}}

{{#if syllabus}}
Syllabus Data:
{{{syllabus}}}
{{/if}}

Based on the data, generate the following three components:

1.  **Performance Insights:** Provide an analysis of the student's academic load. Identify strengths (e.g., well-balanced schedule) and areas for focus (e.g., heavy load on certain days, back-to-back difficult subjects).

2.  **Weekly Study Plan:** Create a detailed, actionable study plan in a clear, easy-to-read table format. The plan should allocate specific study blocks for each subject, considering the class schedule and topics from the syllabus (if provided).

3.  **Recommended Actions:** Suggest a list of 2-3 concrete actions the student can take to improve their learning. For each recommendation, explain *why* it is being suggested. Example: "Recommendation: Review 'Calculus' notes for 15 minutes after each class. Why: This reinforces new concepts immediately, improving long-term retention."

Provide your response in the structured format defined by the output schema.
`,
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
