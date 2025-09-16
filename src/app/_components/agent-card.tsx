'use client';

import Link from 'next/link';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, type LucideIcon } from 'lucide-react';

interface AgentCardProps {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export function AgentCard({
  title,
  description,
  href,
  icon: Icon,
}: AgentCardProps) {
  return (
    <Card className="flex h-full flex-col transition-all hover:border-primary/50 hover:shadow-lg hover-glow">
      <CardHeader>
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto">
        <Button asChild variant="outline" className="w-full">
          <Link href={href}>
            Launch Agent <ArrowRight className="ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
