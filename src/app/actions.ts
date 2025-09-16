
'use server';

import { academicCoachProvidesWeeklySummary } from '@/ai/flows/academic-coach-weekly-summary';
import { z } from 'zod';

const schema = z.object({
  timetable: z.string().min(10, { message: 'Timetable data seems too short.' }),
});

export async function getWeeklySummary(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    timetable: formData.get('timetable'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid timetable data.',
    };
  }

  try {
    const result = await academicCoachProvidesWeeklySummary({
      timetableData: validatedFields.data.timetable,
    });
    return { summary: result.weeklySummary, message: null };
  } catch (e) {
    console.error(e);
    return { summary: null, message: 'Failed to generate summary from AI.' };
  }
}
