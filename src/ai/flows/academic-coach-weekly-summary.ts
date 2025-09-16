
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
  timetable: z
    .string()
    .describe('The timetable data as a string.'),
  syllabus: z
    .string()
    .describe('The syllabus data as a string (optional).'),
});
export type AcademicCoachProvidesWeeklySummaryInput = z.infer<
  typeof AcademicCoachProvidesWeeklySummaryInputSchema
>;

const AcademicCoachProvidesWeeklySummaryOutputSchema = z.object({
  timetableData: z
    .string()
    .describe(
      'The provided timetable, formatted as a string. Each line represents a single class in the format: Day, HH:MM-HH:MM, Subject, Location.'
    ),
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
  hydrationTip: z
    .string()
    .describe(
      'A wellness or hydration tip to help the student stay healthy and focused.'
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
  prompt: `You are an expert AI academic coach. Your task is to provide a comprehensive "Smart Study Coach" analysis based on a student's timetable and syllabus.

Analyze the following timetable and syllabus:

Timetable Data:
{{{timetable}}}

Syllabus Data:
{{{syllabus}}}

Based on the data, generate the following five components:

1.  **Timetable Data:** Re-format the provided timetable data into a clean string where each line represents a class in the format: Day, HH:MM-HH:MM, Subject, Location. Use the exact data from the input.

2.  **Performance Insights:** Provide an analysis of the academic load based on the timetable and syllabus. Identify strengths (e.g., well-balanced schedule) and areas for focus (e.g., heavy load on certain days, back-to-back difficult subjects).

3.  **Weekly Study Plan:** Create a detailed, actionable study plan in a clear, easy-to-read table format. The plan should allocate specific study blocks for each subject, considering the class schedule and topics from the syllabus (if provided).

4.  **Recommended Actions:** Suggest a list of 2-3 concrete actions the student can take to improve their learning. For each recommendation, explain *why* it is being suggested. Example: "Recommendation: Review 'Calculus' notes for 15 minutes after each class. Why: This reinforces new concepts immediately, improving long-term retention."

5.  **Hydration Tip:** Provide a short, simple wellness or hydration tip to help the student stay healthy and focused during their studies.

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
    // The timetableData should be the same as the input timetable, just potentially reformatted by the LLM.
    // To ensure it's correct, we'll just use the input directly.
    return {
      ...(output!),
      timetableData: input.timetable
    };
  }
);
