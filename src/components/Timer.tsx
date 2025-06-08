'use client';

import { useState, useEffect } from 'react';
import { formatDistanceToNowStrict, intervalToDuration } from 'date-fns';

interface TimerProps {
  startTime: number; // Unix timestamp
  isActive: boolean;
}

export function Timer({ startTime, isActive }: TimerProps) {
  const [elapsedTime, setElapsedTime] = useState('');

  useEffect(() => {
    if (!isActive || !startTime) {
      setElapsedTime('00:00');
      return;
    }

    const calculateElapsedTime = () => {
      const now = Date.now();
      if (now < startTime) { // Handles cases where startTime might be in the future slightly
        setElapsedTime('00:00');
        return;
      }
      
      const duration = intervalToDuration({ start: startTime, end: now });
      const minutes = (duration.minutes || 0) + (duration.hours || 0) * 60 + (duration.days || 0) * 24 * 60;
      const seconds = duration.seconds || 0;
      setElapsedTime(`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`);
    };

    calculateElapsedTime(); // Initial calculation
    const intervalId = setInterval(calculateElapsedTime, 1000);

    return () => clearInterval(intervalId);
  }, [startTime, isActive]);

  if (!isActive || !startTime) return <span className="font-mono text-sm">00:00</span>;

  return <span className="font-mono text-sm">{elapsedTime}</span>;
}
