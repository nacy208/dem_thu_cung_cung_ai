'use client';

export default function CountdownTimer({ timeLeft, totalTime }: { timeLeft: number; totalTime: number }) {
  const pct       = (timeLeft / totalTime) * 100;
  const isWarning  = timeLeft <= 5;
  const isCritical = timeLeft <= 2;

  const color     = isCritical ? '#ef4444' : isWarning ? '#eab308' : '#3b82f6';
  const glowColor = isCritical ? 'rgba(239,68,68,0.5)' : isWarning ? 'rgba(234,179,8,0.5)' : 'rgba(59,130,246,0.5)';

  return (
    <div className="gm-glass rounded-2xl border border-yellow-500/30 flex items-center gap-3 px-4 py-2">
      {/* Circular timer — compact */}
      <div className="relative flex-shrink-0" style={{ width: 'clamp(3rem, 6vw, 4.5rem)', height: 'clamp(3rem, 6vw, 4.5rem)' }}>
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="44" stroke="rgba(255,255,255,0.08)" strokeWidth="10" fill="none" />
          <circle
            cx="50" cy="50" r="44"
            stroke={color} strokeWidth="10" fill="none"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 44}`}
            strokeDashoffset={`${2 * Math.PI * 44 * (1 - pct / 100)}`}
            style={{ transition: 'stroke-dashoffset 0.8s linear, stroke 0.3s', filter: `drop-shadow(0 0 5px ${glowColor})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-bold leading-none" style={{ color, fontSize: 'clamp(0.9rem, 2vw, 1.4rem)', textShadow: `0 0 10px ${glowColor}` }}>
            {timeLeft}
          </span>
        </div>
      </div>

      {/* Right side */}
      <div className="flex-1 min-w-0">
        <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">⏱ Thời gian</p>
        <div className="w-full bg-white/10 rounded-full overflow-hidden" style={{ height: '6px' }}>
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}, ${color}aa)`, boxShadow: `0 0 6px ${glowColor}` }}
          />
        </div>
        {isCritical && <p className="text-red-400 text-xs font-bold mt-1 animate-pulse">⚠ Nhanh lên!</p>}
      </div>
    </div>
  );
}
