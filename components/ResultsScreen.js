'use client';

export default function ResultsScreen({ result, onPlayAgain }) {
  const { score, questionNum, history, difficulty } = result;

  const correct  = history.filter(h => h.result === 'correct').length;
  const wrong    = history.filter(h => h.result === 'wrong').length;
  const timeouts = history.filter(h => h.result === 'timeout').length;
  const accuracy = questionNum > 0 ? Math.round((correct / questionNum) * 100) : 0;

  const grade =
    accuracy >= 90 ? { label: 'S', color: '#e8ff47', msg: 'Incredible focus!' } :
    accuracy >= 75 ? { label: 'A', color: '#57ff8f', msg: 'Sharp mind!' } :
    accuracy >= 60 ? { label: 'B', color: '#57c8ff', msg: 'Good work!' } :
    accuracy >= 40 ? { label: 'C', color: '#ffb347', msg: 'Keep practicing.' } :
                     { label: 'D', color: '#ff4757', msg: 'Stay focused!' };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 relative z-10">
      <div className="w-full max-w-md">

        {/* Grade */}
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center justify-center w-28 h-28 rounded-full border-4 mb-4"
            style={{ borderColor: grade.color, boxShadow: `0 0 40px ${grade.color}40` }}
          >
            <span className="mono text-5xl font-bold" style={{ color: grade.color }}>
              {grade.label}
            </span>
          </div>
          <div className="text-2xl font-extrabold">{grade.msg}</div>
          <div className="mono text-xs uppercase tracking-widest mt-1" style={{ color: 'var(--text-dim)' }}>
            {difficulty} difficulty
          </div>
        </div>

        {/* Stats */}
        <div
          className="rounded-2xl border p-6 mb-6 grid grid-cols-2 gap-4"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <Stat label="Final Score" value={score} accent />
          <Stat label="Accuracy" value={`${accuracy}%`} />
          <Stat label="✓ Correct" value={correct} />
          <Stat label="✗ Wrong" value={wrong} />
          <Stat label="⏱ Timeouts" value={timeouts} />
          <Stat label="Questions" value={questionNum} />
        </div>

        {/* History */}
        {history.length > 0 && (
          <div
            className="rounded-2xl border p-4 mb-8 max-h-48 overflow-y-auto"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="mono text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--text-dim)' }}>
              Question Log
            </div>
            <div className="space-y-1">
              {history.map((h, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="mono" style={{ color: 'var(--text-dim)' }}>{h.q}</span>
                  <div className="flex items-center gap-2">
                    <span className="mono text-xs" style={{ color: 'var(--text-dim)' }}>
                      = {h.ans}
                    </span>
                    <span
                      className="mono text-xs font-bold"
                      style={{
                        color: h.result === 'correct' ? '#e8ff47' : '#ff4757',
                      }}
                    >
                      {h.delta > 0 ? `+${h.delta}` : h.delta}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onPlayAgain}
            className="flex-1 py-4 rounded-xl font-extrabold text-base tracking-wide transition-all active:scale-95"
            style={{ background: 'var(--accent)', color: '#0a0a0f', boxShadow: '0 0 24px #e8ff4740' }}
          >
            Play Again
          </button>
          <button
            onClick={onPlayAgain}
            className="px-5 py-4 rounded-xl border font-bold text-sm transition-all active:scale-95"
            style={{ borderColor: 'var(--border)', color: 'var(--text-dim)' }}
          >
            Change Setup
          </button>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }) {
  return (
    <div className="flex flex-col">
      <span className="mono text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--text-dim)' }}>
        {label}
      </span>
      <span
        className="mono text-2xl font-bold"
        style={{ color: accent ? 'var(--accent)' : 'var(--text)' }}
      >
        {value}
      </span>
    </div>
  );
}
