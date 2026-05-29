'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useGameState, getQuestStatus } from '@/lib/gameState';
import { QUIZ_QUESTIONS } from '@/lib/mockData';
import { TimerBar } from '@/components/TimerBar';
import { ProgressBar } from '@/components/ProgressBar';
import { cn } from '@/lib/utils';

type AnswerState = 'unanswered' | 'correct' | 'wrong';

export default function QuizPage() {
  const router = useRouter();
  const { quizScore, setQuizScore, completeQuest, completedQuests, mounted } = useGameState();

  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>('unanswered');
  const [correctCount, setCorrectCount] = useState(0);
  const [timerKey, setTimerKey] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = QUIZ_QUESTIONS[currentQ];
  const isLocked = getQuestStatus('quiz', completedQuests) === 'locked';

  const submitAnswer = useCallback((choiceIndex: number | null) => {
    if (answerState !== 'unanswered') return;
    const isCorrect = choiceIndex === question.correctIndex;
    setSelected(choiceIndex);
    setAnswerState(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) setCorrectCount(c => c + 1);
  }, [answerState, question]);

  const handleExpire = useCallback(() => {
    if (answerState === 'unanswered') {
      submitAnswer(null);
    }
  }, [answerState, submitAnswer]);

  const handleNext = () => {
    if (currentQ < QUIZ_QUESTIONS.length - 1) {
      setCurrentQ(q => q + 1);
      setSelected(null);
      setAnswerState('unanswered');
      setTimerKey(k => k + 1);
    } else {
      const finalScore = correctCount + (answerState === 'correct' ? 1 : 0);
      setQuizScore(finalScore);
      completeQuest('quiz');
      setFinished(true);
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white/30 animate-pulse">Loading quiz...</div>
      </div>
    );
  }

  if (isLocked) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <h2 className="text-2xl font-black text-white mb-2">Quest Locked</h2>
          <p className="text-white/50 mb-6">Complete the CoinDCX Academy first to unlock the quiz.</p>
          <button onClick={() => router.push('/dashboard')} className="px-6 py-3 bg-[#f7b500] text-black font-bold rounded-lg hover:bg-[#ffcc00]">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (quizScore !== null && !finished) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-[#1a1a2e] border border-[#f7b500]/30 rounded-2xl p-8 text-center">
          <div className="text-5xl mb-4">🏆</div>
          <h2 className="text-3xl font-black text-[#f7b500] mb-2">
            {(quizScore ?? 0) >= 4 ? 'Already Aced It!' : 'Quiz Completed!'}
          </h2>
          <p className="text-white/50 mb-2">You scored <span className="text-[#f7b500] font-bold">{quizScore}/5</span> on your previous attempt.</p>
          <button onClick={() => router.push('/dashboard')} className="mt-6 px-6 py-3 bg-[#f7b500] text-black font-bold rounded-lg hover:bg-[#ffcc00]">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    const scorePercent = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);
    const grade = scorePercent >= 80 ? { label: 'Excellent!', emoji: '🏆', color: '#f7b500' }
      : scorePercent >= 60 ? { label: 'Good Job!', emoji: '⭐', color: '#00d4ff' }
      : { label: 'Keep Learning!', emoji: '📚', color: '#00ff88' };

    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-[#1a1a2e] border border-[#f7b500]/30 rounded-2xl p-8 text-center shadow-[0_0_40px_rgba(247,181,0,0.1)]">
          <div className="text-6xl mb-4 animate-bounce">{grade.emoji}</div>
          <h2 className="text-3xl font-black mb-1" style={{ color: grade.color }}>{grade.label}</h2>
          <p className="text-white/50 mb-6">You answered <span className="text-white font-bold">{correctCount}/{QUIZ_QUESTIONS.length}</span> questions correctly.</p>

          <div className="bg-white/5 rounded-xl p-4 mb-6">
            <ProgressBar value={scorePercent} glowColor="gold" height="lg" showLabel />
          </div>

          <div className="bg-[#f7b500]/10 border border-[#f7b500]/30 rounded-lg p-3 mb-6">
            <span className="text-[#f7b500] font-bold text-sm">+150 XP earned for completing the quiz!</span>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => router.push('/dashboard')}
              className="flex-1 py-3 bg-[#f7b500] text-black font-bold rounded-lg hover:bg-[#ffcc00] transition-colors"
            >
              Back to Dashboard
            </button>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: 'CoinDCX Quiz', text: `I scored ${correctCount}/5 on the CoinDCX Crypto Quiz! 🚀` });
                }
              }}
              className="px-4 py-3 bg-white/5 border border-white/10 text-white rounded-lg hover:bg-white/10 transition-colors text-sm"
            >
              Share 📤
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-xl">
        {/* Progress header */}
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => router.push('/dashboard')} className="text-white/40 hover:text-white text-sm transition-colors">← Back</button>
          <span className="text-white/40 font-mono text-sm">Question {currentQ + 1}/{QUIZ_QUESTIONS.length}</span>
          <span className="text-[#f7b500] font-mono text-sm">{correctCount} correct</span>
        </div>

        <ProgressBar value={(currentQ / QUIZ_QUESTIONS.length) * 100} glowColor="cyan" height="sm" className="mb-6" />

        <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          {/* Timer */}
          <div className="mb-5">
            <TimerBar key={timerKey} duration={30} onExpire={handleExpire} />
          </div>

          {/* Question */}
          <h2 className="text-xl font-bold text-white mb-6 leading-relaxed">{question.question}</h2>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option, i) => {
              const isSelected = selected === i;
              const isCorrect = i === question.correctIndex;
              let style = 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 cursor-pointer';

              if (answerState !== 'unanswered') {
                if (isCorrect) style = 'border-[#00ff88]/60 bg-[#00ff88]/10 cursor-default';
                else if (isSelected && !isCorrect) style = 'border-red-500/60 bg-red-500/10 cursor-default';
                else style = 'border-white/5 bg-white/2 opacity-50 cursor-default';
              }

              return (
                <button
                  key={i}
                  onClick={() => answerState === 'unanswered' && submitAnswer(i)}
                  className={cn('w-full text-left px-4 py-3 rounded-xl border transition-all duration-200', style)}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-xs font-mono text-white/50 shrink-0">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className={cn('text-sm', answerState !== 'unanswered' && isCorrect ? 'text-[#00ff88] font-semibold' : 'text-white')}>
                      {option}
                    </span>
                    {answerState !== 'unanswered' && isCorrect && <span className="ml-auto">✓</span>}
                    {answerState !== 'unanswered' && isSelected && !isCorrect && <span className="ml-auto">✗</span>}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {answerState !== 'unanswered' && (
            <div className={cn(
              'mt-4 p-3 rounded-lg border text-sm',
              answerState === 'correct' ? 'border-[#00ff88]/30 bg-[#00ff88]/5 text-[#00ff88]' : 'border-red-500/30 bg-red-500/5 text-red-300'
            )}>
              <span className="font-bold">{answerState === 'correct' ? '✓ Correct! ' : '✗ Wrong. '}</span>
              {question.explanation}
            </div>
          )}

          {/* Next button */}
          {answerState !== 'unanswered' && (
            <button
              onClick={handleNext}
              className="mt-4 w-full py-3 bg-[#f7b500] text-black font-bold rounded-lg hover:bg-[#ffcc00] transition-colors"
            >
              {currentQ < QUIZ_QUESTIONS.length - 1 ? 'Next Question →' : 'See Results 🏆'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
