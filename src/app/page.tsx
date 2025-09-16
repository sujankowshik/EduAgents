
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function WelcomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
      <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4">
        Edu Agents
      </h1>
      <div className="my-8">
        <Image
          src="https://picsum.photos/seed/edu/600/400"
          alt="Smart and helpful learning"
          data-ai-hint="mentorship learning"
          width={600}
          height={400}
          className="rounded-lg shadow-2xl"
        />
      </div>
      <p className="max-w-2xl text-lg md:text-xl text-muted-foreground mb-12">
        Personalized Guidance. Smarter Choices. Brighter Futures. All in One
        Place.
      </p>
      <Button asChild size="lg" className="text-lg">
        <Link href="/dashboard">
          Get Started <ArrowRight className="ml-2" />
        </Link>
      </Button>
    </div>
  );
}
