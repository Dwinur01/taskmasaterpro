'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, RefreshCw } from 'lucide-react';
import { Progress } from '../ui/progress';

export default function PomodoroTimer() {
  const focusTime = 25 * 60;
  const breakTime = 5 * 60;

  const [time, setTime] = useState(focusTime);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime(t => t - 1);
      }, 1000);
    } else if (time === 0) {
      // Switch between focus and break
      setIsBreak(prev => !prev);
      setTime(isBreak ? focusTime : breakTime);
      // Play a sound or show a notification
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isActive, time, isBreak, breakTime, focusTime]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = useCallback(() => {
    setIsActive(false);
    setIsBreak(false);
    setTime(focusTime);
  }, [focusTime]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  const totalTime = isBreak ? breakTime : focusTime;
  const progress = ((totalTime - time) / totalTime) * 100;

  return (
    <Card className="text-center">
      <CardHeader>
        <CardTitle>Pomodoro Timer</CardTitle>
        <CardDescription>{isBreak ? 'Time for a break!' : 'Stay focused'}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <div className="relative w-40 h-40 flex items-center justify-center">
            <Progress value={progress} className="absolute h-full w-full rounded-full [&>div]:bg-primary" style={{transform: 'rotate(-90deg)'}}/>
            <div className='absolute text-4xl font-bold font-mono tabular-nums text-foreground'>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
        </div>
        <div className="flex space-x-4 mt-6">
          <Button onClick={toggleTimer} size="icon" className="h-12 w-12 rounded-full">
            {isActive ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
          </Button>
          <Button onClick={resetTimer} size="icon" variant="outline" className="h-12 w-12 rounded-full">
            <RefreshCw className="h-6 w-6" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
