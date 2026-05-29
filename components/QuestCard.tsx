'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, CheckCircle2, ChevronRight, Loader2 } from 'lucide-react';
import { Quest } from '@/lib/mockData';
import { QuestStatus } from '@/lib/gameState';
import { cn } from '@/lib/utils';

interface QuestCardProps {
  quest: Quest;
  status: QuestStatus;
  index: number;
  onComplete: () => void;
}

const statusStyles = {
  locked: 'border-white/5 bg-white/2 opacity-50',
  active: 'border-[#f7b500]/40 bg-[#1a1a2e] shadow-[0_0_20px_rgba(247,181,0,0.1)]',
  completed: 'border-[#00ff88]/30 bg-[#0a1a0f]',
};

export function QuestCard({ quest, status, index, onComplete }: QuestCardProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleAction = async () => {
    if (status !== 'active') return;
    if (quest.id === 'quiz') {
      router.push('/quiz');
      return;
    }
    setLoading(true);
    // Simulate async action (form submit, etc.)
    await new Promise(r => setTimeout(r, 800));
    onComplete();
    setLoading(false);
  };

  return (
    <div
      className={cn(
        'relative rounded-xl border p-5 transition-all duration-300',
        statusStyles[status],
        status === 'active' && 'hover:border-[#f7b500]/70 hover:shadow-[0_0_30px_rgba(247,181,0,0.2)]'
      )}
    >
      {/* Step number */}
      <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-[#0a0a0f] border border-white/20 flex items-center justify-center">
        <span className="text-xs font-bold text-white/40">{index + 1}</span>
      </div>

      {/* Status icon */}
      <div className="absolute top-4 right-4">
        {status === 'completed' ? (
          <CheckCircle2 className="w-5 h-5 text-[#00ff88]" />
        ) : status === 'locked' ? (
          <Lock className="w-5 h-5 text-white/20" />
        ) : null}
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <span className="text-2xl">{quest.emoji}</span>
          <div className="flex-1">
            <h3
              className={cn(
                'font-bold text-base',
                status === 'completed' ? 'text-[#00ff88]' : status === 'active' ? 'text-white' : 'text-white/40'
              )}
            >
              {quest.title}
            </h3>
            <p className="text-sm text-white/50 mt-0.5 leading-relaxed">{quest.description}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-mono text-[#f7b500]">+{quest.xpReward} XP</span>
            <span className="text-xs text-white/30">• 1 badge</span>
          </div>

          {status === 'active' && (
            <button
              onClick={handleAction}
              disabled={loading}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#f7b500] text-black text-sm font-bold hover:bg-[#ffcc00] transition-colors disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <>
                  {quest.id === 'quiz' ? 'Start Quiz' : 'Complete'}
                  <ChevronRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          )}

          {status === 'completed' && (
            <span className="text-xs font-semibold text-[#00ff88]">Completed ✓</span>
          )}

          {status === 'locked' && (
            <span className="text-xs text-white/25">Complete previous quest</span>
          )}
        </div>
      </div>
    </div>
  );
}
