'use client';

import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getLiveFeedback } from '../actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Mic,
  Video,
  Loader2,
  Sparkles,
  CheckCircle,
  ThumbsDown,
  ChevronRight,
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

type InterviewStage = 'setup' | 'interviewing' | 'summary';

const setupSchema = z.object({
  resume: z.string().min(10, 'Please paste your resume.'),
  jobDescription: z.string().min(10, 'Please paste the job description.'),
});

type SetupFormValues = z.infer<typeof setupSchema>;

interface InterviewTurn {
  question: string;
  answer: string;
  feedback: string;
}

export function MockInterviewClient() {
  const [stage, setStage] = React.useState<InterviewStage>('setup');
  const [setupData, setSetupData] = React.useState<SetupFormValues | null>(null);
  const [currentQuestion, setCurrentQuestion] = React.useState('');
  const [currentAnswer, setCurrentAnswer] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [interviewHistory, setInterviewHistory] = React.useState<InterviewTurn[]>([]);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SetupFormValues>({
    resolver: zodResolver(setupSchema),
  });

  const onSetupSubmit: SubmitHandler<SetupFormValues> = (data) => {
    setSetupData(data);
    setCurrentQuestion(
      'Tell me about yourself and why you are interested in this role.'
    );
    setStage('interviewing');
  };

  const handleAnswerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentAnswer || !setupData) return;

    setIsLoading(true);
    const result = await getLiveFeedback({
      question: currentQuestion,
      answer: currentAnswer,
      ...setupData,
    });
    setIsLoading(false);

    if (result.feedback) {
      setInterviewHistory([
        ...interviewHistory,
        {
          question: currentQuestion,
          answer: currentAnswer,
          feedback: result.feedback.feedback,
        },
      ]);
      setCurrentQuestion(result.feedback.followUpQuestion);
      setCurrentAnswer('');
    } else {
      toast({
        title: 'Error',
        description: result.message || 'An unknown error occurred.',
        variant: 'destructive',
      });
    }
  };

  const renderSetup = () => (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Mock Interview Setup</CardTitle>
        <CardDescription>
          Prepare for your interview by providing your resume and the job
          description.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSetupSubmit)}>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="resume">Your Resume</Label>
            <Textarea
              id="resume"
              {...register('resume')}
              rows={8}
              placeholder="Paste your full resume here..."
            />
            {errors.resume && (
              <p className="text-sm text-destructive">{errors.resume.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="jobDescription">Job Description</Label>
            <Textarea
              id="jobDescription"
              {...register('jobDescription')}
              rows={8}
              placeholder="Paste the job description you're applying for..."
            />
            {errors.jobDescription && (
              <p className="text-sm text-destructive">
                {errors.jobDescription.message}
              </p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full">
            Start Interview
          </Button>
        </CardFooter>
      </form>
    </Card>
  );

  const renderInterview = () => (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Interview in Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="aspect-video bg-muted rounded-lg flex items-center justify-center border"
            >
              <Video className="h-16 w-16 text-muted-foreground" />
            </div>
            <div className="flex items-center justify-center gap-4">
              <Button variant="outline" size="icon">
                <Video className="h-5 w-5" />
              </Button>
              <Button variant="destructive" size="lg" className="rounded-full px-6">
                <Mic className="h-5 w-5 mr-2" /> Record Answer
              </Button>
              <Button variant="outline" size="icon">
                <Mic className="h-5 w-5" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Question {interviewHistory.length + 1}</CardTitle>
            <CardDescription className="text-lg pt-2">{currentQuestion}</CardDescription>
          </CardHeader>
          <form onSubmit={handleAnswerSubmit}>
            <CardContent>
              <Textarea
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                rows={6}
                placeholder="Type your answer here (simulating voice-to-text)..."
                disabled={isLoading}
              />
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button
                variant="secondary"
                onClick={() => setStage('summary')}
              >
                End Interview
              </Button>
              <Button type="submit" disabled={isLoading || !currentAnswer}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit Answer
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>

      <div className="md:col-span-1 space-y-4">
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Sparkles className="text-primary"/> Live Feedback</CardTitle>
            </CardHeader>
            <CardContent>
                {interviewHistory.length > 0 ? (
                    <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                        {interviewHistory.slice().reverse().map((turn, index) => (
                             <Alert key={index}>
                                <AlertTitle>Feedback on Q{interviewHistory.length - index}</AlertTitle>
                                <AlertDescription className="mt-2 text-xs">"{turn.answer.substring(0, 50)}..."</AlertDescription>
                                <AlertDescription className="mt-2">{turn.feedback}</AlertDescription>
                             </Alert>
                        ))}
                    </div>
                ): (
                    <p className="text-sm text-muted-foreground">Your feedback will appear here after you answer a question.</p>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderSummary = () => (
    <Card className="w-full max-w-3xl mx-auto">
        <CardHeader>
            <CardTitle>Interview Summary</CardTitle>
            <CardDescription>Here's a breakdown of your performance.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="text-center">
                <p className="text-muted-foreground">Overall Score</p>
                <p className="text-6xl font-bold text-primary">82%</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-green-50 dark:bg-green-900/20">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-400"><CheckCircle/> Strengths</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc list-inside text-sm space-y-1">
                            <li>Clear and concise communication.</li>
                            <li>Good use of STAR method for behavioral questions.</li>
                            <li>Demonstrated relevant technical knowledge.</li>
                        </ul>
                    </CardContent>
                </Card>
                 <Card className="bg-amber-50 dark:bg-amber-900/20">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400"><ThumbsDown/> Areas for Improvement</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc list-inside text-sm space-y-1">
                            <li>Provide more specific project examples.</li>
                            <li>Could seem more enthusiastic about the role.</li>
                            <li>Expand on answers related to teamwork.</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>

            <Separator/>

            <div>
                <h3 className="text-lg font-semibold mb-2">Detailed Feedback</h3>
                 {interviewHistory.map((turn, index) => (
                    <div key={index} className="mb-4">
                        <Badge variant="secondary">Question {index + 1}</Badge>
                        <p className="font-semibold mt-1">{turn.question}</p>
                        <p className="text-sm text-muted-foreground p-2 bg-muted/50 rounded-md my-2">Your answer: "{turn.answer}"</p>
                        <p className="text-sm">{turn.feedback}</p>
                    </div>
                ))}
            </div>
        </CardContent>
        <CardFooter>
            <Button className="w-full" onClick={() => {
                setStage('setup');
                setInterviewHistory([]);
            }}>
                Start New Interview <ChevronRight className="ml-2 h-4 w-4"/>
            </Button>
        </CardFooter>
    </Card>
  );

  return (
    <div>
      {stage === 'setup' && renderSetup()}
      {stage === 'interviewing' && renderInterview()}
      {stage === 'summary' && renderSummary()}
    </div>
  );
}
