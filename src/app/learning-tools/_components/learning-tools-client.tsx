'use client';

import React from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { getFlashcards } from '../actions';
import { Sparkles, BrainCircuit } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Thinking...' : <><Sparkles className="mr-2 h-4 w-4"/> Ask Question</>}
    </Button>
  );
}

export function LearningToolsClient() {
  const initialState = { message: null, answer: null };
  // Note: Using getFlashcards action which we will adapt.
  const [state, dispatch] = useActionState(getFlashcards, initialState);
  const { pending } = useFormStatus();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BrainCircuit /> Learning Agent
            </CardTitle>
            <CardDescription>
             Ask any academic question and get expert answers instantly.
            </CardDescription>
          </CardHeader>
          <form action={dispatch}>
            <CardContent>
              <Textarea
                name="notes" // Corresponds to the input for the action
                rows={10}
                placeholder="e.g., Explain the theory of relativity in simple terms."
              />
               {state.message && (
                <p className="text-sm text-destructive mt-2">{state.message}</p>
              )}
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>
      </div>

      <div className="md:col-span-2">
        <h2 className="text-2xl font-bold mb-4">Agent's Answer</h2>
        {pending ? (
           <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
        ) : state.answer ? (
          <Card>
            <CardContent className="pt-6">
                <p className="whitespace-pre-wrap">{state.answer}</p>
            </CardContent>
          </Card>
        ) : (
          <Card className="flex flex-col items-center justify-center h-full min-h-[400px]">
            <CardContent className="text-center">
              <Sparkles className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">
                Your Answer Will Appear Here
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Ask the learning agent a question to get started.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
