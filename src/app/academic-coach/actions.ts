
'use server';

import { academicCoachProvidesWeeklySummary } from '@/ai/flows/academic-coach-weekly-summary';
import { z } from 'zod';

const schema = z.object({
  timetable: z.string().min(10, { message: 'Timetable content seems too short.' }),
  syllabus: z.string().optional(),
});

export async function getWeeklySummary(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    timetable: formData.get('timetable'),
    syllabus: formData.get('syllabus'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
    };
  }

  try {
    const result = await academicCoachProvidesWeeklySummary({
      timetable: validatedFields.data.timetable,
      syllabus: validatedFields.data.syllabus || '',
    });
    return { summary: result, message: null };
  } catch (e) {
    console.error(e);
    return { summary: null, message: 'Failed to generate summary from AI.' };
  }
}
