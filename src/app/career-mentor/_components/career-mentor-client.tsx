'use client';

import { getCareerReport } from '../actions';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import {
  FileUp,
  Github,
  Linkedin,
  Paperclip,
  TrendingUp,
  Target,
  FileText,
  Lightbulb,
  MessageSquareQuote,
} from 'lucide-react';
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Generating Report...' : 'Generate Career Report'}
    </Button>
  );
}

export function CareerMentorClient() {
  const initialState = { message: null, report: null };
  const [state, dispatch] = useActionState(getCareerReport, initialState);
  const [resumeFile, setResumeFile] = React.useState<File | null>(null);
  const formRef = React.useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setResumeFile(e.target.files[0]);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!resumeFile) {
      toast({
        title: 'Error',
        description: 'Please upload a resume file.',
        variant: 'destructive',
      });
      return;
    }
    if (resumeFile.type !== 'application/pdf') {
      toast({
        title: 'Error',
        description: 'Only PDF files are allowed for the resume.',
        variant: 'destructive',
      });
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(resumeFile);
    reader.onload = () => {
      const formData = new FormData(formRef.current!);
      formData.set('resumeDataUri', reader.result as string);
      dispatch(formData);
    };
    reader.onerror = () => {
      toast({
        title: 'Error',
        description: 'Failed to read the resume file.',
        variant: 'destructive',
      });
    };
  };

  React.useEffect(() => {
    if (state.message) {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state.message, toast]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Career Mentor</CardTitle>
            <CardDescription>
              Get an AI-powered analysis of your career readiness.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form ref={formRef} onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <Label htmlFor="resume">
                  <Paperclip className="inline-block mr-2 h-4 w-4" />
                  Upload Resume (PDF only)
                </Label>
                <Input
                  id="resume"
                  name="resume"
                  type="file"
                  accept=".pdf"
                  required
                  onChange={handleFileChange}
                />
              </div>
              <div>
                <Label htmlFor="careerPath">
                  <Target className="inline-block mr-2 h-4 w-4" />
                  Target Career Path
                </Label>
                <Input
                  id="careerPath"
                  name="careerPath"
                  defaultValue="Software Engineer"
                  required
                />
              </div>
              <div>
                <Label htmlFor="gitHubLink">
                  <Github className="inline-block mr-2 h-4 w-4" />
                  GitHub Profile (Optional)
                </Label>
                <Input
                  id="gitHubLink"
                  name="gitHubLink"
                  placeholder="https://github.com/username"
                />
              </div>
              <div>
                <Label htmlFor="linkedInLink">
                  <Linkedin className="inline-block mr-2 h-4 w-4" />
                  LinkedIn Profile (Optional)
                </Label>
                <Input
                  id="linkedInLink"
                  name="linkedInLink"
                  placeholder="https://linkedin.com/in/username"
                />
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
        {useFormStatus().pending ? (
          <div className="space-y-6">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
        ) : state.report ? (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp /> Job Readiness Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-bold text-primary">
                    {state.report.jobReadinessScore}%
                  </span>
                  <Progress
                    value={state.report.jobReadinessScore}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText /> ATS Simulation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap font-mono">
                    {state.report.atsSimulation}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb /> Roadmap Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {state.report.roadmapSuggestions}
                  </p>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Linkedin /> LinkedIn Profile Boost
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold">Headline Suggestion:</h4>
                    <p className="text-sm text-primary font-medium p-2 bg-primary/10 rounded-md">
                      {state.report.linkedInHeadline}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Summary Suggestion:</h4>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                      {state.report.linkedInSummary}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquareQuote /> Common Interview Questions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    readOnly
                    value={state.report.interviewQuestions}
                    className="h-64 font-mono text-sm"
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          <Card className="flex flex-col items-center justify-center h-full min-h-[400px]">
            <CardContent className="text-center">
              <FileUp className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">
                Your Report Awaits
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill out the form and upload your resume to generate your
                personalized career readiness report.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
