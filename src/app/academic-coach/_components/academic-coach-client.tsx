'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { getWeeklySummary } from '../actions';
import { TimetableGrid } from '@/app/_components/timetable-grid';
import { Sparkles, Loader2, Upload } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const timetableDataString = `Monday, 9:00-11:00, Calculus, Room 101
Monday, 13:00-16:00, Physics Lab, Lab A
Tuesday, 11:00-13:00, Data Structures, Room 203
Wednesday, 9:00-11:00, Calculus, Room 101
Wednesday, 14:00-15:00, Literature, Hall C
Thursday, 10:00-12:00, Data Structures, Room 203
Thursday, 13:00-15:00, Ethics in AI, Auditorium
Friday, 9:00-11:00, Physics, Room 105`;

// Mock Data for Charts
const weeklySubjectData = [
  { name: 'Calculus', value: 4 },
  { name: 'Physics', value: 5 },
  { name: 'Data Structures', value: 4 },
  { name: 'Literature', value: 1 },
  { name: 'Ethics in AI', value: 2 },
];

const dailyStudyData = [
  { day: 'Mon', Calculus: 2, Physics: 3 },
  { day: 'Tue', 'Data Structures': 2 },
  { day: 'Wed', Calculus: 2, Literature: 1 },
  { day: 'Thu', 'Data Structures': 2, 'Ethics in AI': 2 },
  { day: 'Fri', Physics: 2 },
];

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088fe'];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Schedule
        </>
      )}
    </Button>
  );
}

export function AcademicCoachClient() {
  const initialState = { message: null, summary: null };
  const [state, dispatch] = useActionState(getWeeklySummary, initialState);

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Generate Your Schedule</h1>
        <p className="text-muted-foreground mt-2">Let AI organize your academic life.</p>
      </div>

      <form action={dispatch}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <Card>
            <CardHeader>
              <CardTitle>1. Timetable</CardTitle>
              <CardDescription>
                Paste your timetable below or upload a file.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                name="timetable"
                defaultValue={timetableDataString}
                rows={8}
                placeholder="e.g., Monday, 9:00-11:00, Calculus, Room 101"
              />
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                <Label htmlFor="timetable-file" className="cursor-pointer">
                  <Upload className="mr-2 h-4 w-4" /> Upload Timetable
                  <Input id="timetable-file" type="file" className="sr-only" />
                </Label>
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2. Syllabus (Optional)</CardTitle>
              <CardDescription>
                Provide your syllabus for smarter recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                name="syllabus"
                rows={8}
                placeholder="Paste your syllabus content here..."
              />
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                 <Label htmlFor="syllabus-file" className="cursor-pointer">
                  <Upload className="mr-2 h-4 w-4" /> Upload Syllabus
                  <Input id="syllabus-file" type="file" className="sr-only" />
                </Label>
              </Button>
            </CardFooter>
          </Card>
        </div>
        <div className="mt-8 flex justify-center">
            <SubmitButton />
        </div>
      </form>


      {(useFormStatus().pending || state.summary) && (
        <div className="space-y-8 mt-12">
            <Card>
                <CardHeader>
                <CardTitle>Generated Timetable</CardTitle>
                <CardDescription>
                    Your weekly schedule. Hover over entries for actions.
                </CardDescription>
                </CardHeader>
                <CardContent>
                <TimetableGrid />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                <CardTitle>Smart Study Coach</CardTitle>
                <CardDescription>
                    AI-powered analytics and insights into your study habits.
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                    <h3 className="font-semibold mb-4 text-center">
                        Weekly Subject Distribution
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                        <Pie
                            data={weeklySubjectData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                            nameKey="name"
                            label={({ name, percent }) =>
                            `${name} ${(percent * 100).toFixed(0)}%`
                            }
                        >
                            {weeklySubjectData.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                            />
                            ))}
                        </Pie>
                        <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    </div>
                    <div>
                    <h3 className="font-semibold mb-4 text-center">
                        Daily Study Load
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={dailyStudyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="Calculus" stackId="a" fill="#8884d8" />
                        <Bar dataKey="Physics" stackId="a" fill="#82ca9d" />
                        <Bar dataKey="Data Structures" stackId="a" fill="#ffc658" />
                        <Bar dataKey="Literature" stackId="a" fill="#ff8042" />
                        <Bar dataKey="Ethics in AI" stackId="a" fill="#0088fe" />
                        </BarChart>
                    </ResponsiveContainer>
                    </div>
                </div>
                {state.summary && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                         <Card className="lg:col-span-1">
                            <CardHeader>
                                <CardTitle>Performance Insights</CardTitle>
                                <CardDescription>Strengths & Areas to Focus</CardDescription>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground whitespace-pre-wrap">
                                {state.summary?.performanceInsights}
                            </CardContent>
                        </Card>
                        <Card className="lg:col-span-1">
                            <CardHeader>
                                <CardTitle>Weekly Study Plan</CardTitle>
                                <CardDescription>Your tailored study schedule</CardDescription>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground whitespace-pre-wrap">
                                 {state.summary?.weeklyStudyPlan}
                            </CardContent>
                        </Card>
                        <Card className="lg:col-span-1">
                            <CardHeader>
                                <CardTitle>Recommended Actions</CardTitle>
                                <CardDescription>Steps for improvement</CardDescription>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground whitespace-pre-wrap">
                                {state.summary?.recommendedActions}
                            </CardContent>
                        </Card>
                    </div>
                )}
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
