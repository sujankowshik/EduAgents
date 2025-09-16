'use server';

import { mockInterviewLiveFeedback } from '@/ai/flows/mock-interview-live-feedback';
import { z } from 'zod';

const schema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
  resume: z.string().min(1),
  jobDescription: z.string().min(1),
});

export async function getLiveFeedback(input: {
  question: string;
  answer: string;
  resume: string;
  jobDescription: string;
}) {
  const validatedFields = schema.safeParse(input);

  if (!validatedFields.success) {
    return {
      feedback: null,
      message: 'Invalid input data.',
    };
  }

  try {
    const feedback = await mockInterviewLiveFeedback(validatedFields.data);
    return { feedback, message: null };
  } catch (e) {
    console.error(e);
    return { feedback: null, message: 'Failed to get feedback from AI.' };
  }
}
