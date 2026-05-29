'use client';

import { cn } from '@/lib/utils';
import { getLevel } from '@/lib/gameState';

interface LeaderboardRowProps {
  rank: number;
  name: string;
  xp: number;
  avatar: string;
  completedQuests: number;
  isCurrentUser?: boolean;
}

const rankStyles: Record<number, string> = {
  1: 'text-[#f7b500] text-lg',
  2: 'text-[#c0c0c0] text-base',
  3: 'text-[#cd7f32] text-base',
};

export function LeaderboardRow({ rank, name, xp, avatar, completedQuests, isCurrentUser }: LeaderboardRowProps) {
  const level = getLevel(xp);

  return (
    <div
      className={cn(
        'flex items-center gap-4 px-4 py-3 rounded-lg transition-all',
        isCurrentUser
          ? 'bg-[#1a1500] border border-[#f7b500]/50 shadow-[0_0_12px_rgba(247,181,0,0.15)]'
          : 'bg-white/3 border border-white/5 hover:bg-white/5'
      )}
    >
      <div className={cn('w-7 text-center font-black', rankStyles[rank] ?? 'text-white/40 text-sm')}>
        {rank <= 3 ? ['🥇', '🥈', '🥉'][rank - 1] : rank}
      </div>

      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-lg">
        {avatar}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className={cn('font-semibold text-sm truncate', isCurrentUser ? 'text-[#f7b500]' : 'text-white')}>
            {name}
          </span>
          {isCurrentUser && (
            <span className="text-xs bg-[#f7b500]/20 text-[#f7b500] px-1.5 py-0.5 rounded font-bold shrink-0">YOU</span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs" style={{ color: level.color }}>{level.emoji} {level.name}</span>
          <span className="text-xs text-white/30">• {completedQuests}/5 quests</span>
        </div>
      </div>

      <div className="text-right">
        <div className="text-sm font-mono font-bold text-[#f7b500]">{xp}</div>
        <div className="text-xs text-white/30">XP</div>
      </div>
    </div>
  );
}
