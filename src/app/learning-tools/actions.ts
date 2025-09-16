'use server';

import { generateFlashcards } from '@/ai/flows/flashcard-generator';
import { z } from 'zod';

const schema = z.object({
  notes: z.string().min(10, { message: 'Question must be at least 10 characters long.' }),
});

export async function getFlashcards(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    notes: formData.get('notes'),
  });

  if (!validatedFields.success) {
    return {
      answer: null,
      message: validatedFields.error.flatten().fieldErrors.notes?.join(' '),
    };
  }

  try {
    const result = await generateFlashcards({ notes: validatedFields.data.notes });
    return { answer: result.answer, message: null };
  } catch (e) {
    console.error(e);
    return { answer: null, message: 'Failed to get an answer from the AI.' };
  }
}
