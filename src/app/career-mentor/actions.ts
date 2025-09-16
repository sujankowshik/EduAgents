'use server';

import { careerMentorGeneratesJobReadinessReport } from '@/ai/flows/career-mentor-job-readiness-report';
import { z } from 'zod';

const schema = z.object({
  resumeDataUri: z.string().startsWith('data:application/pdf;base64,'),
  careerPath: z.string().min(3),
  gitHubLink: z.string().optional(),
  linkedInLink: z.string().optional(),
});

export async function getCareerReport(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    resumeDataUri: formData.get('resumeDataUri'),
    careerPath: formData.get('careerPath'),
    gitHubLink: formData.get('gitHubLink'),
    linkedInLink: formData.get('linkedInLink'),
  });

  if (!validatedFields.success) {
    return {
      report: null,
      message: 'Invalid form data. Please ensure the resume is a PDF.',
    };
  }

  try {
    const report = await careerMentorGeneratesJobReadinessReport(
      validatedFields.data
    );
    return { report, message: null };
  } catch (e) {
    console.error(e);
    return { report: null, message: 'Failed to generate report from AI.' };
  }
}
