'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGameState, getQuestStatus, LEVELS } from '@/lib/gameState';
import { QUESTS, BADGES } from '@/lib/mockData';
import { QuestCard } from '@/components/QuestCard';
import { BadgeCard } from '@/components/BadgeCard';
import { ProgressBar } from '@/components/ProgressBar';

export default function DashboardPage() {
  const router = useRouter();
  const { candidateName, xp, level, levelProgress, completedQuests, earnedBadges, completeQuest, mounted } = useGameState();

  useEffect(() => {
    if (mounted && !candidateName) {
      router.replace('/');
    }
  }, [mounted, candidateName, router]);

  if (!mounted || !candidateName) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white/30 animate-pulse">Loading Mission Control...</div>
      </div>
    );
  }

  const nextLevel = LEVELS.find(l => l.minXP > (level.maxXP ?? Infinity));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white">
            Mission Control <span className="text-[#f7b500]">🎯</span>
          </h1>
          <p className="text-white/40 mt-1">
            {candidateName ? `Complete all quests to unlock your CoinDCX journey, ${candidateName}` : 'Complete all quests to unlock your CoinDCX journey'}
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs text-white/30 mb-1">Total XP Earned</div>
          <div className="text-3xl font-black text-[#f7b500] font-mono">{xp}</div>
        </div>
      </div>

      {/* Level card */}
      <div className="bg-[#1a1a2e] border border-white/10 rounded-xl p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-2xl border-2"
              style={{ borderColor: level.color, boxShadow: `0 0 12px ${level.color}40` }}
            >
              {level.emoji}
            </div>
            <div>
              <div className="text-sm text-white/40">Current Level</div>
              <div className="text-xl font-black" style={{ color: level.color }}>{level.name}</div>
            </div>
          </div>
          {nextLevel && (
            <div className="text-right">
              <div className="text-xs text-white/30">Next level</div>
              <div className="text-sm font-bold text-white/60">{nextLevel.emoji} {nextLevel.name}</div>
              <div className="text-xs font-mono text-white/30">{nextLevel.minXP - xp} XP away</div>
            </div>
          )}
        </div>
        <ProgressBar
          value={levelProgress}
          glowColor={level.name === 'Rookie' ? 'green' : level.name === 'Hodler' ? 'cyan' : level.name === 'Diamond Hands' ? 'purple' : 'gold'}
          height="md"
          showLabel
        />
      </div>

      {/* Quests + Badges in 2 columns on large screens */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quest list — takes 2/3 */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-lg font-bold text-white/70 uppercase tracking-widest text-sm">Active Quests</h2>
          {QUESTS.map((quest, index) => (
            <QuestCard
              key={quest.id}
              quest={quest}
              status={getQuestStatus(quest.id, completedQuests)}
              index={index}
              onComplete={() => completeQuest(quest.id)}
            />
          ))}
        </div>

        {/* Badges — takes 1/3 */}
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-white/70 uppercase tracking-widest text-sm">Badges</h2>
          <div className="grid grid-cols-2 gap-3">
            {BADGES.map(badge => (
              <BadgeCard
                key={badge.id}
                badge={badge}
                unlocked={earnedBadges.includes(badge.id)}
              />
            ))}
          </div>

          {/* Stats card */}
          <div className="bg-[#1a1a2e] border border-white/10 rounded-xl p-4 space-y-3 mt-4">
            <h3 className="text-sm font-bold text-white/50 uppercase tracking-wider">Stats</h3>
            {[
              { label: 'Quests Done', value: `${completedQuests.length}/5`, color: '#f7b500' },
              { label: 'Badges Earned', value: `${earnedBadges.length}/5`, color: '#00d4ff' },
              { label: 'Total XP', value: xp.toString(), color: '#00ff88' },
            ].map(stat => (
              <div key={stat.label} className="flex justify-between items-center">
                <span className="text-sm text-white/40">{stat.label}</span>
                <span className="text-sm font-mono font-bold" style={{ color: stat.color }}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
