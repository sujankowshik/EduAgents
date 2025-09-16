
'use client';

import React, { useActionState, useState, useTransition } from 'react';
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
import { Sparkles, Loader2, Upload, Droplets } from 'lucide-react';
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
import { useToast } from '@/hooks/use-toast';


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
    <Button type="submit" disabled={pending} className="w-full max-w-xs mx-auto">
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
  const [timetableContent, setTimetableContent] = useState('');
  const [syllabusContent, setSyllabusContent] = useState('');
  const [timetableFile, setTimetableFile] = useState<File | null>(null);
  const [syllabusFile, setSyllabusFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<string>>,
    fileSetter: React.Dispatch<React.SetStateAction<File | null>>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    fileSetter(file);

    const reader = new FileReader();
    reader.onload = async (event) => {
        const buffer = event.target?.result;
        if (buffer) {
            const text = await parseFile(file.type, buffer as ArrayBuffer);
            setter(text);
        }
    };
    reader.readAsArrayBuffer(file);
  };

  const parseFile = async (fileType: string, buffer: ArrayBuffer): Promise<string> => {
      if (fileType.includes('pdf')) {
          const pdf = await import('pdf-parse/lib/pdf-parse');
          const data = await pdf(Buffer.from(buffer));
          return data.text;
      } else if (fileType.includes('vnd.openxmlformats-officedocument.wordprocessingml.document')) {
          const mammoth = await import('mammoth');
          const { value } = await mammoth.extractRawText({ arrayBuffer: buffer });
          return value;
      } else if (fileType.startsWith('text/')) {
          return new TextDecoder().decode(buffer);
      }
      toast({
          title: "Unsupported File Type",
          description: "Please upload a PDF, DOCX, or plain text file.",
          variant: "destructive"
      });
      return '';
  };


  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Generate Your Schedule</h1>
        <p className="text-muted-foreground mt-2">Let AI organize your academic life from your syllabus.</p>
      </div>

      <form action={dispatch}>
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle>Timetable & Syllabus</CardTitle>
            <CardDescription>
             Provide your timetable and syllabus. The AI will generate an optimized study plan and insights.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
                <Label htmlFor="timetable">Timetable</Label>
                <Textarea
                  id="timetable"
                  name="timetable"
                  value={timetableContent}
                  onChange={(e) => setTimetableContent(e.target.value)}
                  rows={12}
                  placeholder="Paste your timetable content here..."
                  required
                />
                 <Button variant="outline" className="w-full" asChild>
                   <Label htmlFor="timetable-file" className="cursor-pointer">
                    <Upload className="mr-2 h-4 w-4" /> {timetableFile ? timetableFile.name : 'Upload Timetable'}
                    <Input 
                      id="timetable-file" 
                      name="timetable-file" 
                      type="file" 
                      className="sr-only"
                      onChange={(e) => handleFileChange(e, setTimetableContent, setTimetableFile)}
                    />
                  </Label>
                </Button>
            </div>
             <div className="space-y-2">
                <Label htmlFor="syllabus">Syllabus (Optional)</Label>
                <Textarea
                  id="syllabus"
                  name="syllabus"
                  value={syllabusContent}
                  onChange={(e) => setSyllabusContent(e.target.value)}
                  rows={12}
                  placeholder="Paste your syllabus content here..."
                />
                 <Button variant="outline" className="w-full" asChild>
                   <Label htmlFor="syllabus-file" className="cursor-pointer">
                    <Upload className="mr-2 h-4 w-4" /> {syllabusFile ? syllabusFile.name : 'Upload Syllabus'}
                    <Input 
                      id="syllabus-file" 
                      name="syllabus-file" 
                      type="file" 
                      className="sr-only"
                      onChange={(e) => handleFileChange(e, setSyllabusContent, setSyllabusFile)}
                    />
                  </Label>
                </Button>
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-4">
            <SubmitButton />
             {state.message && <p className="text-sm text-destructive">{state.message}</p>}
          </CardFooter>
        </Card>
      </form>


      {(useFormStatus().pending || state.summary) && (
        <div className="space-y-8 mt-12">
            <Card>
                <CardHeader>
                <CardTitle>Generated Timetable</CardTitle>
                <CardDescription>
                    Your AI-generated weekly schedule. Hover over entries for actions.
                </CardDescription>
                </CardHeader>
                <CardContent>
                  {state.summary ? (
                    <TimetableGrid timetableString={state.summary.timetableData} />
                  ) : (
                    <TimetableGrid />
                  )}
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
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
                         <Card className="lg:col-span-1">
                            <CardHeader>
                                <CardTitle>Performance Insights</CardTitle>
                                <CardDescription>Strengths & Areas to Focus</CardDescription>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground whitespace-pre-wrap">
                                {state.summary?.performanceInsights}
                            </CardContent>
                        </Card>
                        <Card className="lg:col-span-2 xl:col-span-1">
                            <CardHeader>
                                <CardTitle>Recommended Actions</CardTitle>
                                <CardDescription>Steps for improvement</CardDescription>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground whitespace-pre-wrap">
                                {state.summary?.recommendedActions}
                            </CardContent>
                        </Card>
                        <Card className="lg:col-span-2 xl:col-span-1">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2"><Droplets className="text-primary"/> Hydration Tip</CardTitle>
                                <CardDescription>A tip for your well-being</CardDescription>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">
                                {state.summary?.hydrationTip}
                            </CardContent>
                        </Card>
                        <Card className="lg:col-span-2 xl:col-span-1">
                            <CardHeader>
                                <CardTitle>Weekly Study Plan</CardTitle>
                                <CardDescription>Your tailored study schedule</CardDescription>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground whitespace-pre-wrap">
                                 {state.summary?.weeklyStudyPlan}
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
