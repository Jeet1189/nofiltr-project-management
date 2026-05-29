'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGameState } from '@/lib/gameState';
import { QUESTS } from '@/lib/mockData';
import { ProgressBar } from '@/components/ProgressBar';

export default function LandingPage() {
  const router = useRouter();
  const { candidateName, setCandidateName, completedQuests, mounted } = useGameState();
  const [nameInput, setNameInput] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (mounted && !candidateName) {
      setShowForm(true);
    }
  }, [mounted, candidateName]);

  const handleStart = () => {
    if (!nameInput.trim()) return;
    setCandidateName(nameInput.trim());
    setShowForm(false);
    router.push('/dashboard');
  };

  const overallProgress = Math.round((completedQuests.length / QUESTS.length) * 100);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white/30 animate-pulse text-lg">Loading...</div>
      </div>
    );
  }

  if (showForm) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div
          className="fixed inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(247,181,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(247,181,0,0.3) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        <div className="relative w-full max-w-md">
          <div className="bg-[#1a1a2e] border border-[#f7b500]/30 rounded-2xl p-8 shadow-[0_0_40px_rgba(247,181,0,0.1)]">
            <div className="text-center mb-8">
              <div className="text-5xl mb-4 animate-float inline-block">🪙</div>
              <h1 className="text-3xl font-black text-gradient-gold mb-2">Welcome to CoinDCX</h1>
              <p className="text-white/50">Your crypto journey begins here. Enter your name to start.</p>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleStart()}
                placeholder="Your full name..."
                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#f7b500]/60 focus:shadow-[0_0_8px_rgba(247,181,0,0.2)] transition-all"
                autoFocus
              />
              <button
                onClick={handleStart}
                disabled={!nameInput.trim()}
                className="w-full py-3 rounded-lg bg-[#f7b500] text-black font-black text-lg hover:bg-[#ffcc00] transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
              >
                Start My Journey 🚀
              </button>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {['500 XP to earn', '5 Quests', '5 Badges'].map(item => (
                <div key={item} className="text-center p-2 bg-white/5 rounded-lg">
                  <p className="text-xs text-white/40">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <div
        className="fixed inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(247,181,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(247,181,0,0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative max-w-3xl mx-auto text-center">
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
          {[
            { emoji: '₿', className: 'absolute top-10 left-10 text-4xl opacity-20 animate-float' },
            { emoji: '💎', className: 'absolute top-20 right-16 text-3xl opacity-15 animate-float-slow' },
            { emoji: '🪙', className: 'absolute top-40 left-4 text-2xl opacity-10 animate-float' },
            { emoji: '🚀', className: 'absolute bottom-20 right-8 text-3xl opacity-20 animate-float-slow' },
            { emoji: '⚡', className: 'absolute bottom-10 left-20 text-2xl opacity-15 animate-float' },
          ].map((icon, i) => (
            <div key={i} className={icon.className}>{icon.emoji}</div>
          ))}
        </div>

        <div className="mb-8">
          <div className="text-7xl mb-6 animate-float inline-block">🪙</div>
          <h1 className="text-4xl sm:text-5xl font-black mb-3">
            <span className="text-white">Welcome back, </span>
            <span className="text-gradient-gold">{candidateName}!</span>
          </h1>
          <p className="text-white/50 text-lg">Ready to complete your onboarding journey?</p>
        </div>

        <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-6 mb-8 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-white">Overall Progress</h2>
            <span className="text-[#f7b500] font-mono font-bold">{completedQuests.length}/{QUESTS.length} Quests</span>
          </div>
          <ProgressBar value={overallProgress} glowColor="gold" height="lg" showLabel />

          <div className="grid grid-cols-5 gap-2 mt-4">
            {QUESTS.map(quest => (
              <div
                key={quest.id}
                className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                  completedQuests.includes(quest.id)
                    ? 'bg-[#f7b500]/10 border border-[#f7b500]/30'
                    : 'bg-white/3 border border-white/5'
                }`}
              >
                <span className="text-base">{quest.emoji}</span>
                <span className="text-[10px] text-white/40 text-center leading-tight">{quest.title}</span>
                {completedQuests.includes(quest.id) && (
                  <span className="text-[10px] text-[#00ff88]">✓</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => router.push('/dashboard')}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#f7b500] text-black font-black text-xl hover:bg-[#ffcc00] transition-all hover:scale-105 active:scale-95"
        >
          {completedQuests.length === 0 ? '🚀 Begin Mission Control' : '⚡ Continue Journey'}
        </button>

        {completedQuests.length === QUESTS.length && (
          <div className="mt-8 bg-[#0a1a0f] border border-[#00ff88]/30 rounded-xl p-6">
            <div className="text-4xl mb-2">🎉</div>
            <h3 className="text-xl font-black text-[#00ff88]">Onboarding Complete!</h3>
            <p className="text-white/50 mt-1">You&apos;re ready to join the CoinDCX family. See you on Day 1!</p>
          </div>
        )}
      </div>
    </div>
  );
}
