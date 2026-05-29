'use client';

import { useGameState, LEVELS } from '@/lib/gameState';
import { ProgressBar } from './ProgressBar';
import { cn } from '@/lib/utils';

export function XPBar() {
  const { xp, level, levelProgress, mounted } = useGameState();

  if (!mounted) {
    return <div className="h-8 bg-white/5 rounded-lg animate-pulse w-48" />;
  }

  const nextLevel = LEVELS.find(l => l.minXP > (level.maxXP ?? Infinity));

  return (
    <div className="flex items-center gap-3 min-w-[200px]">
      <div className="flex flex-col gap-1 flex-1">
        <div className="flex justify-between items-center">
          <span
            className="text-xs font-bold tracking-wider"
            style={{ color: level.color }}
          >
            {level.emoji} {level.name}
          </span>
          <span className="text-xs text-white/50 font-mono">{xp} XP</span>
        </div>
        <ProgressBar
          value={levelProgress}
          glowColor={level.name === 'Rookie' ? 'green' : level.name === 'Hodler' ? 'cyan' : level.name === 'Diamond Hands' ? 'purple' : 'gold'}
          height="sm"
        />
        {nextLevel && (
          <div className="text-xs text-white/30 text-right font-mono">
            {nextLevel.minXP - xp} XP to {nextLevel.name}
          </div>
        )}
      </div>
    </div>
  );
}
