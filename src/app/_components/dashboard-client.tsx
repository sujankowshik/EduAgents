'use client';

import { AgentCard } from './agent-card';
import { BotMessageSquare, Briefcase, BookOpen, Calendar } from 'lucide-react';
import { User } from 'lucide-react';

const agents = [
  {
    title: 'Timetable Generator',
    description: 'Plan your week with AI. Let us build your schedule.',
    href: '/timetable-generator',
    icon: Calendar,
  },
  {
    title: 'Career Mentor',
    description: 'Get career advice, a smart roadmap, and resume feedback.',
    href: '/career-mentor',
    icon: Briefcase,
  },
  {
    title: 'Mock Interview',
    description: 'Practice interviews with real-time AI feedback.',
    href: '/mock-interview',
    icon: BotMessageSquare,
  },
  {
    title: 'Learning Agent',
    description: 'Ask any question. Get expert academic answers instantly.',
    href: '/learning-agent',
    icon: BookOpen,
  },
];

export function DashboardClient() {
  const userName = 'Edu Agent'; // This would be dynamic in a real app

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight flex items-center">
          Welcome Back, {userName}
          <User className="ml-3 h-8 w-8 text-primary" />
        </h1>
        <p className="text-muted-foreground mt-2">
          Your journey starts here. Choose an agent and dive in.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {agents.map((agent) => (
          <AgentCard key={agent.title} {...agent} />
        ))}
      </div>
    </div>
  );
}
