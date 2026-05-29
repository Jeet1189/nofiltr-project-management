export type QuestId = 'profile' | 'documents' | 'academy' | 'quiz' | 'team';
export type BadgeId = 'early-bird' | 'document-master' | 'crypto-scholar' | 'quiz-champion' | 'team-player';

export interface Quest {
  id: QuestId;
  title: string;
  description: string;
  emoji: string;
  xpReward: number;
  badgeId: BadgeId;
}

export interface Badge {
  id: BadgeId;
  title: string;
  description: string;
  emoji: string;
}

export interface QuizQuestion {
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface LeaderboardCandidate {
  id: string;
  name: string;
  xp: number;
  avatar: string;
  completedQuests: number;
}

export const QUESTS: Quest[] = [
  {
    id: 'profile',
    title: 'Profile Setup',
    description: 'Complete your professional profile — add your bio, LinkedIn, and a photo.',
    emoji: '👤',
    xpReward: 75,
    badgeId: 'early-bird',
  },
  {
    id: 'documents',
    title: 'Document Vault',
    description: 'Submit your KYC documents: PAN card, Aadhaar, and degree certificate.',
    emoji: '🗂️',
    xpReward: 100,
    badgeId: 'document-master',
  },
  {
    id: 'academy',
    title: 'CoinDCX Academy',
    description: 'Watch 3 intro videos about our mission, culture, and crypto ecosystem.',
    emoji: '🎓',
    xpReward: 125,
    badgeId: 'crypto-scholar',
  },
  {
    id: 'quiz',
    title: 'Crypto Quiz',
    description: 'Prove your crypto knowledge with our 5-question challenge. Score high for bonus XP!',
    emoji: '🧠',
    xpReward: 150,
    badgeId: 'quiz-champion',
  },
  {
    id: 'team',
    title: 'Meet the Team',
    description: 'Browse your future colleagues and RSVP to the virtual welcome call.',
    emoji: '🤝',
    xpReward: 50,
    badgeId: 'team-player',
  },
];

export const BADGES: Badge[] = [
  { id: 'early-bird', title: 'Early Bird', description: 'First to complete your profile', emoji: '🐦' },
  { id: 'document-master', title: 'Document Master', description: 'All documents submitted', emoji: '📜' },
  { id: 'crypto-scholar', title: 'Crypto Scholar', description: 'Completed the CoinDCX Academy', emoji: '🎓' },
  { id: 'quiz-champion', title: 'Quiz Champion', description: 'Aced the crypto challenge', emoji: '🏆' },
  { id: 'team-player', title: 'Team Player', description: 'Met the entire team', emoji: '🤝' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: 'What is Bitcoin\'s maximum supply?',
    options: ['10 million BTC', '21 million BTC', '100 million BTC', 'Unlimited'],
    correctIndex: 1,
    explanation: 'Bitcoin has a hard cap of 21 million coins, making it deflationary by design.',
  },
  {
    question: 'What technology underpins most cryptocurrencies?',
    options: ['Cloud computing', 'Blockchain', 'Quantum computing', 'Neural networks'],
    correctIndex: 1,
    explanation: 'Blockchain is a distributed ledger that records transactions across many computers immutably.',
  },
  {
    question: 'What does "DeFi" stand for?',
    options: ['Digital Finance', 'Decentralized Finance', 'Distributed Fiat', 'Direct Finance'],
    correctIndex: 1,
    explanation: 'DeFi (Decentralized Finance) refers to financial services built on blockchain without traditional intermediaries.',
  },
  {
    question: 'What is a "wallet" in crypto?',
    options: ['A physical card', 'A bank account', 'Software to store private keys', 'An exchange account'],
    correctIndex: 2,
    explanation: 'A crypto wallet stores your private keys, allowing you to sign transactions and access your funds.',
  },
  {
    question: 'What is the process of validating transactions on Proof-of-Work blockchains?',
    options: ['Staking', 'Minting', 'Mining', 'Forging'],
    correctIndex: 2,
    explanation: 'Mining uses computational power to solve cryptographic puzzles and add new blocks to the chain.',
  },
];

export const LEADERBOARD_CANDIDATES: LeaderboardCandidate[] = [
  { id: 'c1', name: 'Arjun Sharma', xp: 487, avatar: '🦁', completedQuests: 4 },
  { id: 'c2', name: 'Priya Nair', xp: 450, avatar: '🐯', completedQuests: 4 },
  { id: 'c3', name: 'Rahul Gupta', xp: 390, avatar: '🦊', completedQuests: 3 },
  { id: 'c4', name: 'Sneha Patel', xp: 350, avatar: '🐺', completedQuests: 3 },
  { id: 'c5', name: 'Vikram Singh', xp: 300, avatar: '🦅', completedQuests: 3 },
  { id: 'c6', name: 'Ananya Roy', xp: 250, avatar: '🦋', completedQuests: 2 },
  { id: 'c7', name: 'Karthik Menon', xp: 175, avatar: '🐬', completedQuests: 2 },
  { id: 'c8', name: 'Deepika Joshi', xp: 125, avatar: '🦚', completedQuests: 1 },
  { id: 'c9', name: 'Aditya Kumar', xp: 75, avatar: '🐋', completedQuests: 1 },
  { id: 'c10', name: 'Meera Iyer', xp: 25, avatar: '🦜', completedQuests: 0 },
];
