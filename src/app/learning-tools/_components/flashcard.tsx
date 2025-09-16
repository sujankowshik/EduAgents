'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { RotateCcw } from 'lucide-react';

interface FlashcardProps {
  front: string;
  back: string;
}

export function Flashcard({ front, back }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = React.useState(false);

  return (
    <div
      className="group w-full aspect-[1.5] [perspective:1000px]"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <Card
        className={cn(
          'relative w-full h-full [transform-style:preserve-3d] transition-transform duration-500 cursor-pointer',
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        )}
      >
        {/* Front of the card */}
        <div className="absolute w-full h-full [backface-visibility:hidden] flex items-center justify-center p-6">
          <CardContent className="text-center">
            <p className="text-2xl font-semibold">{front}</p>
          </CardContent>
        </div>
        {/* Back of the card */}
        <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] flex items-center justify-center p-6 bg-accent">
          <CardContent className="text-center">
            <p className="text-lg text-accent-foreground">{back}</p>
          </CardContent>
        </div>
      </Card>
      <div className="text-center mt-2 text-sm text-muted-foreground flex items-center justify-center gap-2">
        <RotateCcw className="h-4 w-4"/> Click card to flip
      </div>
    </div>
  );
}
