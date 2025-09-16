
'use server';

import { academicCoachProvidesWeeklySummary } from '@/ai/flows/academic-coach-weekly-summary';
import { z } from 'zod';

const schema = z.object({
  syllabus: z.string().min(10, { message: 'Syllabus content seems too short.' }),
});

export async function getWeeklySummary(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    syllabus: formData.get('syllabus'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
    };
  }

  try {
    const result = await academicCoachProvidesWeeklySummary({
      syllabus: validatedFields.data.syllabus,
    });
    return { summary: result, message: null };
  } catch (e) {
    console.error(e);
    return { summary: null, message: 'Failed to generate summary from AI.' };
  }
}
