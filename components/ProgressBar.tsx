'use client';

import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number; // 0-100
  glowColor?: 'gold' | 'cyan' | 'green' | 'purple';
  height?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animated?: boolean;
  className?: string;
}

const colorMap = {
  gold: { bar: 'bg-[#f7b500]', glow: 'shadow-[0_0_8px_#f7b500]', text: 'text-[#f7b500]' },
  cyan: { bar: 'bg-[#00d4ff]', glow: 'shadow-[0_0_8px_#00d4ff]', text: 'text-[#00d4ff]' },
  green: { bar: 'bg-[#00ff88]', glow: 'shadow-[0_0_8px_#00ff88]', text: 'text-[#00ff88]' },
  purple: { bar: 'bg-[#a78bfa]', glow: 'shadow-[0_0_8px_#a78bfa]', text: 'text-[#a78bfa]' },
};

const heightMap = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-4',
};

export function ProgressBar({
  value,
  glowColor = 'gold',
  height = 'md',
  showLabel = false,
  animated = false,
  className,
}: ProgressBarProps) {
  const colors = colorMap[glowColor];
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className={cn('text-xs font-mono mb-1', colors.text)}>{clamped}%</div>
      )}
      <div className={cn('w-full bg-white/10 rounded-full overflow-hidden', heightMap[height])}>
        <div
          className={cn(
            'h-full rounded-full transition-all duration-700 ease-out',
            colors.bar,
            colors.glow,
            animated && 'animate-pulse'
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
