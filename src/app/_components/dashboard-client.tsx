'use client';

import { AgentCard } from './agent-card';
import { BotMessageSquare, Briefcase, BookOpen, Calendar } from 'lucide-react';

const agents = [
  {
    title: 'Academic Coach',
    description:
      'Get AI-powered summaries and insights from your weekly schedule.',
    href: '/academic-coach',
    icon: Calendar,
  },
  {
    title: 'Career Mentor',
    description:
      'Receive a job readiness report based on your resume and career path.',
    href: '/career-mentor',
    icon: Briefcase,
  },
  {
    title: 'Mock Interview',
    description:
      'Practice your interviewing skills with live AI feedback and follow-up questions.',
    href: '/mock-interview',
    icon: BotMessageSquare,
  },
  {
    title: 'Flashcard Generator',
    description:
      'Automatically create flashcards from your notes to aid your studies.',
    href: '/learning-tools',
    icon: BookOpen,
  },
];

export function DashboardClient() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">NexusLearn Agents</h1>
        <p className="text-muted-foreground">
          Your personal AI-powered learning and career copilots.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {agents.map((agent) => (
          <AgentCard key={agent.title} {...agent} />
        ))}
      </div>
    </div>
  );
}
