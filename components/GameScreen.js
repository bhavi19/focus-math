'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import TimerRing from './TimerRing';
import { generateQuestion } from '../lib/questions';

const TIMER_SECONDS = 5;
const POINTS_CORRECT = { easy: 10, medium: 20, hard: 35 };
const POINTS_TIMEOUT = { easy: -5, medium: -8, hard: -12 };
const POINTS_WRONG = { easy: -3, medium: -5, hard: -8 };

function PointBubble({ delta, id }) {
  return (
    <div
      key={id}
      className="mono pointer-events-none fixed text-2xl font-bold"
      style={{
        top: '38%',
        left: '50%',
        transform: 'translateX(-50%)',
        color: delta > 0 ? 'var(--accent)' : 'var(--danger)',
        animation: 'bubbleUp 0.8s ease-out forwards',
        zIndex: 100,
      }}
    >
      {delta > 0 ? `+${delta}` : delta}
    </div>
  );
}

export default function GameScreen({ config, onGameOver }) {
  const { difficulty, types } = config;

  const [question, setQuestion] = useState(null);
  const [input, setInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [score, setScore] = useState(0);
  const [questionNum, setQuestionNum] = useState(-1);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong' | 'timeout'
  const [cardKey, setCardKey] = useState(0);
  const [history, setHistory] = useState([]);
  const [scorePop, setScorePop] = useState(false);
  const [bubble, setBubble] = useState(null); // { delta, id }


  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const lockedRef = useRef(false); // prevent double-submit during feedback

  const nextQuestion = useCallback(() => {
    lockedRef.current = false;
    setQuestion(generateQuestion(types, difficulty));
    setInput('');
    setTimeLeft(TIMER_SECONDS);
    setFeedback(null);
    setCardKey(k => k + 1);
    setQuestionNum(n => n + 1);
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [types, difficulty]);

  // Init first question
  useEffect(() => { nextQuestion(); }, []);

  // Timer countdown
  useEffect(() => {
    if (feedback) return;
    if (timeLeft <= 0) return;
    timerRef.current = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timerRef.current);
  }, [timeLeft, feedback]);

  // Handle timeout
  useEffect(() => {
    if (timeLeft === 0 && !feedback && !lockedRef.current) {
      lockedRef.current = true;
      const penalty = POINTS_TIMEOUT[difficulty];
      setScore(s => Math.max(0, s + penalty));
      setStreak(0);
      setFeedback('timeout');
      setHistory(h => [...h, { q: question?.question, ans: question?.answer, result: 'timeout', delta: penalty }]);
      setScorePop(true);
      setBubble({ delta: penalty, id: Date.now() });

      setTimeout(() => { setScorePop(false); nextQuestion(); }, 1200);
    }
  }, [timeLeft, feedback]);

  function handleSubmit() {
    if (!question || feedback || lockedRef.current) return;
    const parsed = parseInt(input.trim(), 10);
    if (isNaN(parsed)) return;

    lockedRef.current = true;
    clearTimeout(timerRef.current);

    if (parsed === question.answer) {
      const pts = POINTS_CORRECT[difficulty] + streak * 2; // streak bonus
      setScore(s => s + pts);
      setStreak(s => s + 1);
      setFeedback('correct');
      setHistory(h => [...h, { q: question.question, ans: question.answer, result: 'correct', delta: pts }]);
      setScorePop(true);
      setBubble({ delta: pts, id: Date.now() });

      setTimeout(() => { setScorePop(false); nextQuestion(); }, 700);
    } else {
      const penalty = POINTS_WRONG[difficulty];
      setScore(s => Math.max(0, s + penalty));
      setStreak(0);
      setFeedback('wrong');
      setHistory(h => [...h, { q: question.question, ans: question.answer, result: 'wrong', delta: penalty }]);
      setScorePop(true);
      setBubble({ delta: penalty, id: Date.now() });

      setTimeout(() => { setScorePop(false); nextQuestion(); }, 1000);
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter') handleSubmit();
  }

  const feedbackColor = feedback === 'correct' ? '#e8ff47' : '#ff4757';
  const feedbackBg = feedback === 'correct' ? '#e8ff4712' : '#ff475712';

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 relative z-10">
      {/* Top bar */}
      <div className="w-full max-w-md flex items-center justify-between mb-10">
        <div>
          <div className="mono text-xs tracking-widest uppercase" style={{ color: 'var(--text-dim)' }}>Score</div>
          <div
            className={`mono text-2xl font-bold ${scorePop ? 'score-pop' : ''}`}
            style={{ color: 'var(--accent)' }}
          >
            {score}
          </div>
        </div>

        <div className="text-center">
          <div className="mono text-xs tracking-widest uppercase" style={{ color: 'var(--text-dim)' }}>Q</div>
          <div className="mono text-xl font-bold">{questionNum}</div>
        </div>

        <div className="text-right">
          <div className="mono text-xs tracking-widest uppercase" style={{ color: 'var(--text-dim)' }}>Streak</div>
          <div className="mono text-xl font-bold flex items-center justify-end gap-1">
            {streak > 0 && <span style={{ color: 'var(--accent)' }}>🔥</span>}
            <span>{streak}</span>
          </div>
        </div>
      </div>

      {/* Timer */}
      <TimerRing timeLeft={timeLeft} totalTime={TIMER_SECONDS} size={110} />

      {/* Question card */}
      <div
        key={cardKey}
        className="slide-up mt-8 w-full max-w-md rounded-2xl border p-8 text-center"
        style={{
          background: feedback ? feedbackBg : 'var(--surface)',
          borderColor: feedback ? feedbackColor : 'var(--border)',
          transition: 'background 0.2s, border-color 0.2s',
        }}
      >
        <div
          className="mono text-xs uppercase tracking-widest mb-4"
          style={{ color: 'var(--text-dim)' }}
        >
          {difficulty} · solve
        </div>

        <div className="text-3xl md:text-5xl font-extrabold mb-8 tracking-tight"
>
          {question?.question ?? '…'}
        </div>

        {feedback ? (
          <div className="text-lg font-bold" style={{ color: feedbackColor }}>
            {feedback === 'correct'
              ? `✓ Correct! +${history[history.length - 1]?.delta}`
              : feedback === 'timeout'
                ? `⏱ Time's up! Answer: ${question?.answer}`
                : `✗ Wrong! Answer: ${question?.answer}`
            }
          </div>
        ) : (
          <div className="flex gap-3">
            <input
              ref={inputRef}
              type="number"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Your answer…"
              className="mono flex-1 rounded-xl px-4 py-3 text-xl text-center outline-none border transition-all"
              style={{
                background: '#0a0a0f',
                borderColor: input ? 'var(--accent)' : 'var(--border)',
                color: 'var(--text)',
              }}
              autoFocus
            />
            <button
              onClick={handleSubmit}
              className="px-5 py-3 rounded-xl font-bold text-sm transition-all active:scale-95"
              style={{ background: 'var(--accent)', color: '#0a0a0f' }}
            >
              ✓
            </button>
          </div>
        )}
      </div>

      {/* Streak bonus hint */}
      {streak >= 3 && !feedback && (
        <div className="mt-4 mono text-xs" style={{ color: 'var(--accent)' }}>
          🔥 Streak bonus active! +{streak * 2} extra per correct
        </div>
      )}

      {/* End game */}
      <button
        onClick={() => {
          clearTimeout(timerRef.current);
          const answeredCount = history.length;
          onGameOver({ score, questionNum: answeredCount, history, difficulty })
        }
        }
        className="mt-10 mono text-xs uppercase tracking-widest transition-opacity hover:opacity-100"
        style={{ color: 'var(--text-dim)', opacity: 0.4 }}
      >
        End Session
      </button>
      {bubble && <PointBubble delta={bubble.delta} id={bubble.id} />}

    </div>
  );
}
