'use client';

import { BarChart, FileUp, Lightbulb, PieChartIcon } from 'lucide-react';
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
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { TimetableGrid } from './timetable-grid';
import { getWeeklySummary } from '../actions';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  Bar,
  BarChart as RechartsBarChart,
  Pie,
  PieChart as RechartsPieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts';
import { Skeleton } from '@/components/ui/skeleton';

const subjectDistributionData = [
  { subject: 'Calculus', hours: 4, fill: 'var(--color-calculus)' },
  { subject: 'Physics', hours: 5, fill: 'var(--color-physics)' },
  { subject: 'Data Structures', hours: 4, fill: 'var(--color-data)' },
  { subject: 'Literature', hours: 1, fill: 'var(--color-literature)' },
  { subject: 'Ethics in AI', hours: 2, fill: 'var(--color-ethics)' },
];

const dailyLoadData = [
  { day: 'Mon', hours: 5 },
  { day: 'Tue', hours: 2 },
  { day: 'Wed', hours: 3 },
  { day: 'Thu', hours: 4 },
  { day: 'Fri', hours: 2 },
];

const chartConfig = {
  hours: {
    label: 'Hours',
  },
  calculus: {
    label: 'Calculus',
    color: 'hsl(var(--chart-1))',
  },
  physics: {
    label: 'Physics',
    color: 'hsl(var(--chart-2))',
  },
  data: {
    label: 'Data Structures',
    color: 'hsl(var(--chart-3))',
  },
  literature: {
    label: 'Literature',
    color: 'hsl(var(--chart-4))',
  },
  ethics: {
    label: 'Ethics in AI',
    color: 'hsl(var(--chart-5))',
  },
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? 'Generating...' : 'Generate Insights'}
    </Button>
  );
}

export function DashboardClient() {
  const initialState = { message: null, summary: null };
  const [state, dispatch] = useActionState(getWeeklySummary, initialState);

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Welcome to NexusLearn!</CardTitle>
            <CardDescription>
              Your AI-powered academic co-pilot. Start by adding your schedule.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button size="sm" variant="secondary" className="w-full">
              <FileUp className="mr-2 h-4 w-4" /> Upload Schedule File
            </Button>
          </CardContent>
        </Card>
        <Card>
          <form action={dispatch}>
            <CardHeader>
              <CardTitle>Academic Coach</CardTitle>
              <CardDescription>
                Paste your schedule text below for an AI summary and tips.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <Label htmlFor="timetable" className="sr-only">
                  Timetable
                </Label>
                <Textarea
                  id="timetable"
                  name="timetable"
                  placeholder="e.g., Monday, 9:00-10:00, Calculus, Room 101..."
                  defaultValue="Monday, 9:00-11:00, Calculus, Room 101&#10;Monday, 13:00-16:00, Physics Lab, Lab A&#10;Tuesday, 11:00-13:00, Data Structures, Room 203&#10;Wednesday, 9:00-11:00, Calculus, Room 101&#10;Wednesday, 14:00-15:00, Literature, Hall C&#10;Thursday, 10:00-12:00, Data Structures, Room 203&#10;Thursday, 13:00-15:00, Ethics in AI, Auditorium&#10;Friday, 9:00-11:00, Physics, Room 105"
                />
              </div>
            </CardContent>
            <CardFooter className="flex-col items-start gap-2">
              <SubmitButton />
              {state.message && (
                <p className="text-sm text-destructive">{state.message}</p>
              )}
            </CardFooter>
          </form>
        </Card>
        {state.summary && (
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <Lightbulb className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>Weekly Summary</CardTitle>
                <CardDescription>AI-generated insights for your week.</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{state.summary}</p>
            </CardContent>
          </Card>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Timetable</CardTitle>
          <CardDescription>A visual overview of your schedule.</CardDescription>
        </CardHeader>
        <CardContent>
          <TimetableGrid />
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChartIcon className="h-5 w-5 text-primary" /> Subject Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
              <RechartsPieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                  data={subjectDistributionData}
                  dataKey="hours"
                  nameKey="subject"
                  innerRadius={60}
                  strokeWidth={5}
                />
              </RechartsPieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="h-5 w-5 text-primary" /> Daily Load
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="max-h-[300px] w-full">
              <RechartsBarChart
                accessibilityLayer
                data={dailyLoadData}
                margin={{ top: 20, left: -20, right: 20 }}
              >
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  label={{ value: 'Hours', angle: -90, position: 'insideLeft', offset: 10 }}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Bar dataKey="hours" fill="var(--color-ethics)" radius={8} />
              </RechartsBarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
