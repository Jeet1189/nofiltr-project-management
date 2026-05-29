'use client';

import { useEffect } from 'react';
import { useGameState } from '@/lib/gameState';

export function LevelUpOverlay() {
  const { leveledUp, level, clearLevelUp } = useGameState();

  useEffect(() => {
    if (leveledUp) {
      const timer = setTimeout(clearLevelUp, 3000);
      return () => clearTimeout(timer);
    }
  }, [leveledUp, clearLevelUp]);

  if (!leveledUp) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(247,181,0,0.15) 0%, transparent 70%)' }}
    >
      <div className="text-center animate-[levelUp_0.6s_ease-out]">
        <div className="text-6xl mb-3 animate-bounce">{level.emoji}</div>
        <div className="text-3xl font-black text-[#f7b500] tracking-wider">LEVEL UP!</div>
        <div className="text-xl text-white mt-1">{level.name}</div>
        <div className="flex justify-center gap-1 mt-3">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className="text-xl animate-ping"
              style={{ animationDelay: `${i * 100}ms`, animationDuration: '1s' }}
            >
              ⭐
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
