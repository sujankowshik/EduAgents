'use server';

import { generateFlashcards } from '@/ai/flows/flashcard-generator';
import { z } from 'zod';

const schema = z.object({
  notes: z.string().min(20, { message: 'Notes must be at least 20 characters long.' }),
});

export async function getFlashcards(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    notes: formData.get('notes'),
  });

  if (!validatedFields.success) {
    return {
      flashcards: null,
      message: validatedFields.error.flatten().fieldErrors.notes?.join(' '),
    };
  }

  try {
    const result = await generateFlashcards({ notes: validatedFields.data.notes });
    return { flashcards: result.flashcards, message: null };
  } catch (e) {
    console.error(e);
    return { flashcards: null, message: 'Failed to generate flashcards from AI.' };
  }
}
