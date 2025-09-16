'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { getWeeklySummary } from '../actions';
import { TimetableGrid } from '@/app/_components/timetable-grid';
import { Sparkles, Loader2 } from 'lucide-react';

const timetableDataString = `Monday, 9:00-11:00, Calculus, Room 101
Monday, 13:00-16:00, Physics Lab, Lab A
Tuesday, 11:00-13:00, Data Structures, Room 203
Wednesday, 9:00-11:00, Calculus, Room 101
Wednesday, 14:00-15:00, Literature, Hall C
Thursday, 10:00-12:00, Data Structures, Room 203
Thursday, 13:00-15:00, Ethics in AI, Auditorium
Friday, 9:00-11:00, Physics, Room 105`;


function SubmitButton() {
  const { pending } = useFormStatus();
  return (
     <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating Summary...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Weekly Summary
        </>
      )}
    </Button>
  );
}


export function AcademicCoachClient() {
  const initialState = { message: null, summary: null };
  const [state, dispatch] = useActionState(getWeeklySummary, initialState);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>My Timetable</CardTitle>
            <CardDescription>
              A visual overview of your weekly schedule.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TimetableGrid />
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1 space-y-8">
        <Card>
           <CardHeader>
            <CardTitle>AI Academic Coach</CardTitle>
            <CardDescription>
              Generate a summary of your week to identify key events and potential conflicts.
            </CardDescription>
          </CardHeader>
          <form action={dispatch}>
            <input type="hidden" name="timetable" value={timetableDataString} />
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Weekly Summary</CardTitle>
            </CardHeader>
            <CardContent>
                {state.summary && (
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{state.summary}</p>
                )}
                {state.message && (
                    <p className="text-sm text-destructive">{state.message}</p>
                )}
                {!state.summary && !state.message && (
                    <p className="text-sm text-muted-foreground">
                        Click the button above to generate your AI-powered weekly summary.
                    </p>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
