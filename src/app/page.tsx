
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function WelcomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
      <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 font-headline">
        EduAgents
      </h1>
      <p className="max-w-2xl text-lg md:text-xl text-muted-foreground my-12">
        Personalized Guidance. Smarter Choices. Brighter Futures. All in One
        Place.
      </p>
      <Button asChild size="lg" className="text-lg hover-glow">
        <Link href="/login">
          Get Started <ArrowRight className="ml-2" />
        </Link>
      </Button>
    </div>
  );
}
