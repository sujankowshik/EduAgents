'use client';

import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Mail, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock data for the timetable
const timetableData = [
  { day: 'Monday', time: '9:00', duration: 2, subject: 'Calculus', color: 'bg-blue-200/50 border-blue-400', location: 'Room 101' },
  { day: 'Monday', time: '13:00', duration: 3, subject: 'Physics Lab', color: 'bg-green-200/50 border-green-400', location: 'Lab A' },
  { day: 'Tuesday', time: '11:00', duration: 2, subject: 'Data Structures', color: 'bg-purple-200/50 border-purple-400', location: 'Room 203' },
  { day: 'Wednesday', time: '9:00', duration: 2, subject: 'Calculus', color: 'bg-blue-200/50 border-blue-400', location: 'Room 101' },
  { day: 'Wednesday', time: '14:00', duration: 1, subject: 'Literature', color: 'bg-yellow-200/50 border-yellow-400', location: 'Hall C' },
  { day: 'Thursday', time: '10:00', duration: 2, subject: 'Data Structures', color: 'bg-purple-200/50 border-purple-400', location: 'Room 203' },
  { day: 'Thursday', time: '13:00', duration: 2, subject: 'Ethics in AI', color: 'bg-red-200/50 border-red-400', location: 'Auditorium' },
  { day: 'Friday', time: '9:00', duration: 2, subject: 'Physics', color: 'bg-green-200/50 border-green-400', location: 'Room 105' },
];

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const times = Array.from({ length: 12 }, (_, i) => `${i + 8}:00`); // 8am to 7pm

const dayToGridCol: { [key: string]: number } = {
  'Monday': 2, 'Tuesday': 3, 'Wednesday': 4, 'Thursday': 5, 'Friday': 6
};

const timeToGridRow = (time: string) => {
  const hour = parseInt(time.split(':')[0]);
  return hour - 8 + 2; // +2 to account for header row
};

export function TimetableGrid() {
  return (
    <div className="relative min-h-[500px]">
      <div className="grid grid-cols-[auto_repeat(5,1fr)] grid-rows-[auto_repeat(13,1fr)] gap-1 text-sm h-full">
        {/* Time column */}
        <div className="sr-only">Time</div>
        {times.map((time, index) => (
          <div key={time} className="row-start-2 row-end-[14] flex items-start justify-end pr-2 text-muted-foreground" style={{ gridRow: index + 2 }}>
            <span className="-translate-y-1/2">{time}</span>
          </div>
        ))}

        {/* Day row */}
        {days.map((day, index) => (
          <div key={day} className="col-start-2 col-end-7 text-center font-semibold py-2" style={{ gridColumn: index + 2 }}>
            {day}
          </div>
        ))}
        
        {/* Horizontal grid lines */}
        {times.map((_, index) => (
            <div key={`hline-${index}`} className="border-b col-start-2 col-span-5" style={{ gridRow: index + 2 }}></div>
        ))}

        {/* Timetable entries */}
        {timetableData.map((entry, index) => (
          <Popover key={index}>
            <PopoverTrigger asChild>
              <div
                className={cn(
                  'rounded-lg p-2 text-xs shadow-sm cursor-pointer border text-foreground/80 overflow-hidden flex flex-col transition-all hover:shadow-md hover:scale-[1.02]',
                  entry.color
                )}
                style={{
                  gridColumn: dayToGridCol[entry.day],
                  gridRow: `${timeToGridRow(entry.time)} / span ${entry.duration}`,
                }}
              >
                <p className="font-bold text-foreground">{entry.subject}</p>
                <p>{entry.location}</p>
                 <p className="mt-auto text-foreground/60">{entry.time} - {parseInt(entry.time.split(':')[0]) + entry.duration}:00</p>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-56">
              <div className="space-y-2">
                <h4 className="font-medium leading-none">{entry.subject}</h4>
                <p className="text-sm text-muted-foreground">
                  {entry.day}, {entry.time} - {parseInt(entry.time.split(':')[0]) + entry.duration}:00
                </p>
                <p className="text-sm text-muted-foreground">Location: {entry.location}</p>
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="w-full">
                    <Mail className="mr-2 h-4 w-4" /> Email
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    <Bell className="mr-2 h-4 w-4" /> Remind
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        ))}
      </div>
    </div>
  );
}
