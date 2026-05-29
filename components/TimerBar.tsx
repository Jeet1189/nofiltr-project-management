'use client';

import { useState, useEffect, useRef } from 'react';
import { ProgressBar } from './ProgressBar';

interface TimerBarProps {
  duration: number; // seconds
  onExpire: () => void;
}

export function TimerBar({ duration, onExpire }: TimerBarProps) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    setTimeLeft(duration);
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          onExpireRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [duration]);

  const progress = (timeLeft / duration) * 100;
  // green = safe (>50%), gold = warning (25–50%), cyan = urgent (<25%)
  const color = progress > 50 ? 'green' : progress > 25 ? 'gold' : 'cyan';

  return (
    <div className="flex items-center gap-3">
      <ProgressBar value={progress} glowColor={color} height="md" />
      <span className="text-sm font-mono text-white/60 w-8 text-right shrink-0">{timeLeft}s</span>
    </div>
  );
}
