'use client';

export default function TimerRing({ timeLeft, totalTime = 5, size = 120 }) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = timeLeft / totalTime;
  const offset = circumference * (1 - progress);
  const danger = timeLeft <= 2;
  const center = size / 2;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          className="timer-ring-track"
          cx={center} cy={center} r={radius}
          fill="none" strokeWidth={6}
        />
        <circle
          className={`timer-ring-fill${danger ? ' danger' : ''}`}
          cx={center} cy={center} r={radius}
          fill="none" strokeWidth={6}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`mono absolute text-2xl font-bold ${danger ? 'text-red-400' : 'text-[var(--accent)]'} ${danger ? 'timer-danger' : ''}`}
      >
        {timeLeft}
      </span>
    </div>
  );
}
