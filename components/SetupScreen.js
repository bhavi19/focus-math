'use client';

const DIFFICULTIES = [
  { id: 'easy',   label: 'Easy',   desc: 'Small numbers, basic ops' },
  { id: 'medium', label: 'Medium', desc: 'Larger numbers, two-step' },
  { id: 'hard',   label: 'Hard',   desc: 'Multi-step, bigger values' },
];

const TYPES = [
  { id: 'arithmetic', label: 'Arithmetic', example: '14 × 6 = ?' },
  { id: 'algebra',    label: 'Algebra',    example: '3x + 2 = 11' },
];

export default function SetupScreen({ onStart }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 relative z-10 overflow-x-hidden">
      {/* Logo */}
      <div className="mb-12 text-center">
        <div className="mono text-xs tracking-[0.3em] text-[var(--text-dim)] uppercase mb-3">
          Train Your Mind
        </div>
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight">
          Focus<span style={{ color: 'var(--accent)' }}>Math</span>
        </h1>
        <div
          className="mt-3 h-px w-32 mx-auto"
          style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)' }}
        />
      </div>

      <SetupForm onStart={onStart} />
    </div>
  );
}

function SetupForm({ onStart }) {
  const [difficulty, setDifficulty] = require('react').useState('medium');
  const [types, setTypes] = require('react').useState(['arithmetic', 'algebra']);

  function toggleType(id) {
    setTypes(prev =>
      prev.includes(id)
        ? prev.length > 1 ? prev.filter(t => t !== id) : prev
        : [...prev, id]
    );
  }

  return (
    <div className="w-full max-w-md space-y-8">
      {/* Difficulty */}
      <div>
        <p className="mono text-xs tracking-widest text-[var(--text-dim)] uppercase mb-4">
          Difficulty
        </p>
        <div className="grid grid-cols-3 gap-3">
          {DIFFICULTIES.map(d => (
            <button
              key={d.id}
              onClick={() => setDifficulty(d.id)}
              className="flex flex-col items-center p-4 rounded-xl border transition-all duration-200"
              style={{
                background: difficulty === d.id ? 'var(--accent)' : 'var(--surface)',
                borderColor: difficulty === d.id ? 'var(--accent)' : 'var(--border)',
                color: difficulty === d.id ? '#0a0a0f' : 'var(--text)',
                transform: difficulty === d.id ? 'scale(1.04)' : 'scale(1)',
              }}
            >
              <span className="font-bold text-sm">{d.label}</span>
              <span
                className="text-xs mt-1 text-center leading-tight"
                style={{ opacity: 0.7 }}
              >
                {d.desc}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Question Types */}
      <div>
        <p className="mono text-xs tracking-widest text-[var(--text-dim)] uppercase mb-4">
          Question Types
        </p>
        <div className="grid grid-cols-2 gap-3">
          {TYPES.map(t => {
            const active = types.includes(t.id);
            return (
              <button
                key={t.id}
                onClick={() => toggleType(t.id)}
                className="flex flex-col items-start p-4 rounded-xl border transition-all duration-200 text-left"
                style={{
                  background: active ? '#e8ff4718' : 'var(--surface)',
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-4 h-4 rounded-sm border-2 flex items-center justify-center transition-all"
                    style={{ borderColor: active ? 'var(--accent)' : 'var(--muted)', background: active ? 'var(--accent)' : 'transparent' }}
                  >
                    {active && <span style={{ color: '#0a0a0f', fontSize: 10, fontWeight: 900 }}>✓</span>}
                  </div>
                  <span className="font-bold text-sm">{t.label}</span>
                </div>
                <span className="mono text-xs" style={{ color: 'var(--text-dim)' }}>{t.example}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Start */}
      <button
        onClick={() => onStart({ difficulty, types })}
        className="w-full py-4 rounded-xl font-extrabold text-lg tracking-wide transition-all duration-200 active:scale-95"
        style={{
          background: 'var(--accent)',
          color: '#0a0a0f',
          boxShadow: '0 0 32px #e8ff4740',
        }}
        onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 48px #e8ff4770'}
        onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 32px #e8ff4740'}
      >
        Start Game →
      </button>

      <p className="text-center text-xs mono" style={{ color: 'var(--text-dim)' }}>
        5 seconds per question · Points lost for timeout
      </p>
    </div>
  );
}
