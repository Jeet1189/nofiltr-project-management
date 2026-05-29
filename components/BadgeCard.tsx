'use client';

import { Badge } from '@/lib/mockData';
import { cn } from '@/lib/utils';

interface BadgeCardProps {
  badge: Badge;
  unlocked: boolean;
}

export function BadgeCard({ badge, unlocked }: BadgeCardProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-300',
        unlocked
          ? 'border-[#f7b500]/50 bg-[#1a1500] shadow-[0_0_16px_rgba(247,181,0,0.2)]'
          : 'border-white/5 bg-white/2 opacity-40 grayscale'
      )}
    >
      <div
        className={cn(
          'w-12 h-12 rounded-full flex items-center justify-center text-2xl',
          unlocked ? 'bg-[#f7b500]/10' : 'bg-white/5'
        )}
      >
        {unlocked ? badge.emoji : '🔒'}
      </div>
      <div className="text-center">
        <p
          className={cn(
            'text-xs font-bold',
            unlocked ? 'text-[#f7b500]' : 'text-white/30'
          )}
        >
          {badge.title}
        </p>
        <p className="text-xs text-white/30 mt-0.5">{badge.description}</p>
      </div>
    </div>
  );
}
