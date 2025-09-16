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
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Flashcard } from './flashcard';
import { getFlashcards } from '../actions';
import { FileUp, Sparkles } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Generating...' : <><Sparkles className="mr-2 h-4 w-4"/> Generate Flashcards</>}
    </Button>
  );
}

export function LearningToolsClient() {
  const initialState = { message: null, flashcards: null };
  const [state, dispatch] = useActionState(getFlashcards, initialState);
  const { pending } = useFormStatus();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Flashcard Generator</CardTitle>
            <CardDescription>
              Paste your notes to create a set of interactive flashcards.
            </CardDescription>
          </CardHeader>
          <form action={dispatch}>
            <CardContent>
              <Textarea
                name="notes"
                rows={15}
                placeholder="Paste your class notes, book chapters, or any text here..."
              />
               {state.message && (
                <p className="text-sm text-destructive mt-2">{state.message}</p>
              )}
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <SubmitButton />
              <Button variant="secondary" className="w-full">
                <FileUp className="mr-2 h-4 w-4" /> Upload Notes File
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>

      <div className="md:col-span-2">
        <h2 className="text-2xl font-bold mb-4">Generated Flashcards</h2>
        {pending ? (
          <div className="w-full max-w-xl mx-auto">
            <Skeleton className="aspect-[1.5] w-full" />
          </div>
        ) : state.flashcards && state.flashcards.length > 0 ? (
          <Carousel className="w-full max-w-xl mx-auto">
            <CarouselContent>
              {state.flashcards.map((card, index) => (
                <CarouselItem key={index}>
                  <Flashcard front={card.front} back={card.back} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        ) : (
          <Card className="flex flex-col items-center justify-center h-full min-h-[400px]">
            <CardContent className="text-center">
              <Sparkles className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">
                Your Study Cards Appear Here
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Paste your notes into the generator and watch the magic happen.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
