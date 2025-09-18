
'use server';

import { academicCoachProvidesWeeklySummary } from '@/ai/flows/academic-coach-weekly-summary';
import { z } from 'zod';
import mammoth from 'mammoth';

async function parseFile(file: File): Promise<string> {
    const buffer = await file.arrayBuffer();
    if (file.type.includes('pdf')) {
        const pdf = (await import('pdf-parse')).default;
        const data = await pdf(Buffer.from(buffer));
        return data.text;
    } else if (file.type.includes('vnd.openxmlformats-officedocument.wordprocessingml.document')) {
        const { value } = await mammoth.extractRawText({ arrayBuffer: buffer });
        return value;
    }
    
    // Fallback for other file types that might contain text
    try {
        // The fatal flag means it will throw an error for invalid UTF-8, which is good for catching binary files.
        return new TextDecoder('utf-8', { fatal: true }).decode(buffer);
    } catch (error) {
        // If it's not valid UTF-8, it's likely a binary file we don't support.
        throw new Error('Unsupported file type. Please upload a PDF, DOCX, or a text-based file.');
    }
}

export async function getWeeklySummary(prevState: any, formData: FormData) {
  
  const timetableText = formData.get('timetable') as string;
  const syllabusText = formData.get('syllabus') as string;
  const timetableFile = formData.get('timetable-file') as File;
  const syllabusFile = formData.get('syllabus-file') as File;

  let timetableContent = timetableText;
  let syllabusContent = syllabusText;

  try {
    if (timetableFile && timetableFile.size > 0) {
        timetableContent = await parseFile(timetableFile);
    }
    if (syllabusFile && syllabusFile.size > 0) {
        syllabusContent = await parseFile(syllabusFile);
    }
  } catch (error) {
    console.error(error);
    return { summary: null, message: (error as Error).message };
  }

  const schema = z.object({
    timetable: z.string().min(10, { message: 'Timetable content seems too short.' }),
    syllabus: z.string().optional(),
  });

  const validatedFields = schema.safeParse({
    timetable: timetableContent,
    syllabus: syllabusContent,
  });

  if (!validatedFields.success) {
    return {
      summary: null,
      message: validatedFields.error.flatten().fieldErrors.timetable?.join(' ') || 'Invalid form data.',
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
