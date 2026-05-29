'use client';

import { useGameState } from '@/lib/gameState';
import { LEADERBOARD_CANDIDATES } from '@/lib/mockData';
import { LeaderboardRow } from '@/components/LeaderboardRow';

export default function LeaderboardPage() {
  const { candidateName, xp, completedQuests, mounted } = useGameState();

  const allCandidates = mounted && candidateName
    ? [
        ...LEADERBOARD_CANDIDATES,
        { id: 'current', name: candidateName, xp, avatar: '⭐', completedQuests: completedQuests.length },
      ]
    : LEADERBOARD_CANDIDATES;

  const sorted = [...allCandidates].sort((a, b) => b.xp - a.xp || a.name.localeCompare(b.name));

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white mb-1">
          Leaderboard <span>🏆</span>
        </h1>
        <p className="text-white/40">How does your onboarding stack up?</p>
      </div>

      {/* Top 3 podium */}
      {sorted.length >= 3 && (
        <div className="flex items-end justify-center gap-4 mb-8 h-32">
          {[sorted[1], sorted[0], sorted[2]].map((candidate, podiumPos) => {
            const heights = ['h-24', 'h-32', 'h-20'];
            const positions = [2, 1, 3];
            const isCurrent = candidate.id === 'current';
            return (
              <div key={candidate.id} className="flex flex-col items-center gap-1">
                <div className="text-2xl">{candidate.avatar}</div>
                <div className={`text-xs text-center max-w-[80px] truncate ${isCurrent ? 'text-[#f7b500] font-bold' : 'text-white/60'}`}>{candidate.name}</div>
                <div
                  className={`w-20 ${heights[podiumPos]} rounded-t-lg flex items-end justify-center pb-2`}
                  style={{
                    background: podiumPos === 1
                      ? 'linear-gradient(180deg, rgba(247,181,0,0.3), rgba(247,181,0,0.1))'
                      : podiumPos === 0
                      ? 'linear-gradient(180deg, rgba(192,192,192,0.3), rgba(192,192,192,0.1))'
                      : 'linear-gradient(180deg, rgba(205,127,50,0.3), rgba(205,127,50,0.1))',
                    border: `1px solid ${podiumPos === 1 ? 'rgba(247,181,0,0.4)' : podiumPos === 0 ? 'rgba(192,192,192,0.4)' : 'rgba(205,127,50,0.4)'}`,
                  }}
                >
                  <span className="text-lg font-black" style={{ color: podiumPos === 1 ? '#f7b500' : podiumPos === 0 ? '#c0c0c0' : '#cd7f32' }}>
                    {positions[podiumPos]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full list */}
      <div className="space-y-2">
        {sorted.map((candidate, index) => (
          <LeaderboardRow
            key={candidate.id}
            rank={index + 1}
            name={candidate.name}
            xp={candidate.xp}
            avatar={candidate.avatar}
            completedQuests={candidate.completedQuests}
            isCurrentUser={candidate.id === 'current'}
          />
        ))}
      </div>

      {mounted && candidateName && (
        <div className="mt-6 text-center text-sm text-white/30">
          You are ranked #{sorted.findIndex(c => c.id === 'current') + 1} of {sorted.length} candidates
        </div>
      )}
    </div>
  );
}
