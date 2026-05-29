'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { QuestId, BadgeId, QUESTS, BADGES } from './mockData';

export type Level = 'Rookie' | 'Hodler' | 'Diamond Hands' | 'CoinDCX Pro';

export interface LevelInfo {
  name: Level;
  emoji: string;
  minXP: number;
  maxXP: number | null;
  color: string;
}

export const LEVELS: LevelInfo[] = [
  { name: 'Rookie', emoji: '🌱', minXP: 0, maxXP: 99, color: '#00ff88' },
  { name: 'Hodler', emoji: '💰', minXP: 100, maxXP: 249, color: '#00d4ff' },
  { name: 'Diamond Hands', emoji: '💎', minXP: 250, maxXP: 499, color: '#a78bfa' },
  { name: 'CoinDCX Pro', emoji: '🚀', minXP: 500, maxXP: null, color: '#f7b500' },
];

export function getLevel(xp: number): LevelInfo {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXP) return LEVELS[i];
  }
  return LEVELS[0];
}

export function getLevelProgress(xp: number): number {
  const level = getLevel(xp);
  if (level.maxXP === null) return 100;
  const range = level.maxXP - level.minXP;
  const progress = xp - level.minXP;
  return Math.min(100, Math.round((progress / range) * 100));
}

export function getEarnedBadges(completedQuests: QuestId[], quizScore: number | null): BadgeId[] {
  const badges: BadgeId[] = [];
  for (const quest of QUESTS) {
    if (completedQuests.includes(quest.id)) {
      badges.push(quest.badgeId);
    }
  }
  return badges;
}

export function isQuestUnlocked(questId: QuestId, completedQuests: QuestId[]): boolean {
  const questIndex = QUESTS.findIndex(q => q.id === questId);
  if (questIndex === 0) return true;
  const previousQuest = QUESTS[questIndex - 1];
  return completedQuests.includes(previousQuest.id);
}

export type QuestStatus = 'locked' | 'active' | 'completed';

export function getQuestStatus(questId: QuestId, completedQuests: QuestId[]): QuestStatus {
  if (completedQuests.includes(questId)) return 'completed';
  if (isQuestUnlocked(questId, completedQuests)) return 'active';
  return 'locked';
}

interface StoredState {
  candidateName: string;
  xp: number;
  completedQuests: QuestId[];
  quizScore: number | null;
}

interface GameContextValue extends StoredState {
  mounted: boolean;
  level: LevelInfo;
  levelProgress: number;
  earnedBadges: BadgeId[];
  setCandidateName: (name: string) => void;
  completeQuest: (questId: QuestId) => void;
  setQuizScore: (score: number) => void;
  leveledUp: boolean;
  clearLevelUp: () => void;
}

const DEFAULT_STATE: StoredState = {
  candidateName: '',
  xp: 0,
  completedQuests: [],
  quizScore: null,
};

const GameContext = createContext<GameContextValue | null>(null);

const STORAGE_KEY = 'coindcx_onboarding_state';

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoredState>(DEFAULT_STATE);
  const [mounted, setMounted] = useState(false);
  const [leveledUp, setLeveledUp] = useState(false);
  const prevLevelRef = useRef<Level | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Validate shape before applying to avoid runtime errors from corrupted storage
        if (
          parsed &&
          typeof parsed === 'object' &&
          typeof parsed.candidateName === 'string' &&
          typeof parsed.xp === 'number' &&
          Array.isArray(parsed.completedQuests)
        ) {
          setState({ ...DEFAULT_STATE, ...parsed });
        }
      }
    } catch {
      // ignore parse/validation errors — start fresh
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, mounted]);

  const currentLevel = getLevel(state.xp);

  useEffect(() => {
    if (!mounted) return;
    if (prevLevelRef.current !== null && prevLevelRef.current !== currentLevel.name) {
      setLeveledUp(true);
    }
    prevLevelRef.current = currentLevel.name;
  }, [currentLevel.name, mounted]);

  const setCandidateName = useCallback((name: string) => {
    setState(prev => ({ ...prev, candidateName: name }));
  }, []);

  const completeQuest = useCallback((questId: QuestId) => {
    setState(prev => {
      if (prev.completedQuests.includes(questId)) return prev;
      const quest = QUESTS.find(q => q.id === questId);
      const xpReward = quest?.xpReward ?? 0;
      return {
        ...prev,
        completedQuests: [...prev.completedQuests, questId],
        xp: prev.xp + xpReward,
      };
    });
  }, []);

  const setQuizScore = useCallback((score: number) => {
    setState(prev => ({ ...prev, quizScore: score }));
  }, []);

  const clearLevelUp = useCallback(() => setLeveledUp(false), []);

  const value: GameContextValue = {
    ...state,
    mounted,
    level: currentLevel,
    levelProgress: getLevelProgress(state.xp),
    earnedBadges: getEarnedBadges(state.completedQuests, state.quizScore),
    setCandidateName,
    completeQuest,
    setQuizScore,
    leveledUp,
    clearLevelUp,
  };

  return React.createElement(GameContext.Provider, { value }, children);
}

export function useGameState(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGameState must be used within GameProvider');
  return ctx;
}
