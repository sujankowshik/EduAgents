'use server';
/**
 * @fileOverview A career mentor agent that generates a job readiness report based on a student's resume and target career path.
 *
 * - careerMentorGeneratesJobReadinessReport - A function that handles the generation of the job readiness report.
 * - CareerMentorGeneratesJobReadinessReportInput - The input type for the careerMentorGeneratesJobReadinessReport function.
 * - CareerMentorGeneratesJobReadinessReportOutput - The return type for the careerMentorGeneratesJobReadinessReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerMentorGeneratesJobReadinessReportInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "A resume, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>' (e.g. PDF)."
    ),
  careerPath: z.string().describe('The target career path for the student.'),
  gitHubLink: z.string().optional().describe('Optional link to the student\'s GitHub profile.'),
  linkedInLink: z.string().optional().describe('Optional link to the student\'s LinkedIn profile.'),
});
export type CareerMentorGeneratesJobReadinessReportInput = z.infer<
  typeof CareerMentorGeneratesJobReadinessReportInputSchema
>;

const CareerMentorGeneratesJobReadinessReportOutputSchema = z.object({
  jobReadinessScore: z
    .number()
    .describe('A score from 0-100 representing the student\'s job readiness.'),
  atsSimulation: z
    .string()
    .describe('An ATS simulation report highlighting missing keywords.'),
  peerBenchmarking: z
    .string()
    .describe('A comparison of the student to their peers in the chosen role.'),
  roadmapSuggestions: z
    .string()
    .describe('Suggested portfolio projects and certifications.'),
  linkedInHeadline: z
    .string()
    .describe('An AI-generated LinkedIn headline for the student.'),
  linkedInSummary: z
    .string()
    .describe('An AI-generated LinkedIn summary for the student.'),
  interviewQuestions: z
    .string()
    .describe('Common interview questions with model answers.'),
});
export type CareerMentorGeneratesJobReadinessReportOutput = z.infer<
  typeof CareerMentorGeneratesJobReadinessReportOutputSchema
>;

export async function careerMentorGeneratesJobReadinessReport(
  input: CareerMentorGeneratesJobReadinessReportInput
): Promise<CareerMentorGeneratesJobReadinessReportOutput> {
  return careerMentorGeneratesJobReadinessReportFlow(input);
}

const getJobReadinessScore = ai.defineTool({
  name: 'getJobReadinessScore',
  description: 'Calculates a job readiness score based on various factors.',
  inputSchema: z.object({
    atsSimulation: z
      .string()
      .describe('The ATS simulation report highlighting missing keywords.'),
    peerBenchmarking: z
      .string()
      .describe('A comparison of the student to their peers in the chosen role.'),
    roadmapSuggestions: z
      .string()
      .describe('Suggested portfolio projects and certifications.'),
    linkedInHeadline: z.string().describe('An AI-generated LinkedIn headline for the student.'),
    linkedInSummary: z.string().describe('An AI-generated LinkedIn summary for the student.'),
    interviewQuestions: z
      .string()
      .describe('Common interview questions with model answers.'),
  }),
  outputSchema: z.number().describe('A score from 0-100 representing the student\'s job readiness.'),
},
  async (input) => {
    // Implement the logic to calculate the job readiness score based on the input.
    // This is a placeholder, replace with actual implementation.
    // Consider factors like ATS simulation results, peer benchmarking, etc.
    return Math.floor(Math.random() * 100); // Placeholder implementation
  }
);

const prompt = ai.definePrompt({
  name: 'careerMentorGeneratesJobReadinessReportPrompt',
  input: {schema: CareerMentorGeneratesJobReadinessReportInputSchema},
  output: {schema: CareerMentorGeneratesJobReadinessReportOutputSchema},
  tools: [getJobReadinessScore],
  prompt: `You are a career mentor AI agent. Your goal is to provide a comprehensive job readiness report to students based on their resume and target career path.

  Analyze the student's resume and the target career path to generate the following:

  - An ATS simulation report highlighting missing keywords.
  - A comparison of the student to their peers in the chosen role.
  - Suggested portfolio projects and certifications.
  - An AI-generated LinkedIn headline for the student.
  - An AI-generated LinkedIn summary for the student.
  - Common interview questions with model answers.

  Then, use the getJobReadinessScore tool to calculate the job readiness score.

  Resume: {{media url=resumeDataUri}}
  Target Career Path: {{{careerPath}}}
  GitHub Link: {{{gitHubLink}}}
  LinkedIn Link: {{{linkedInLink}}}

  Output the job readiness report.
  `,
});

const careerMentorGeneratesJobReadinessReportFlow = ai.defineFlow(
  {
    name: 'careerMentorGeneratesJobReadinessReportFlow',
    inputSchema: CareerMentorGeneratesJobReadinessReportInputSchema,
    outputSchema: CareerMentorGeneratesJobReadinessReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);

    // The prompt has the jobReadinessScore, so we can return the output.
    return output!;
  }
);
