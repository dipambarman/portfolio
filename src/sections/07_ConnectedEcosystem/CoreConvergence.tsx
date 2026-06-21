interface CoreConvergenceProps {
  progress: number;
}

export function CoreConvergence({ progress }: CoreConvergenceProps) {
  // Phase 5: 0.70 – 0.85 → everything converges to center core
  const phase5 = progress > 0.70 ? Math.min(1, (progress - 0.70) / 0.15) : 0;
  
  const isVisible = progress > 0.65 && progress < 0.92;
  
  if (!isVisible) return null;

  const coreScale = 0.3 + phase5 * 0.7;
  const coreOpacity = Math.min(1, (progress - 0.65) / 0.10);
  const textOpacity = phase5 > 0.4 ? Math.min(1, (phase5 - 0.4) / 0.3) : 0;
  const fadeOut = progress > 0.87 ? (progress - 0.87) / 0.05 : 0;

  // Convergence lines (rays pointing inward)
  const rayCount = 24;
  const rays = Array.from({ length: rayCount }, (_, i) => {
    const angle = (i / rayCount) * Math.PI * 2;
    const outerR = 45 - phase5 * 15;
    const innerR = 3 + phase5 * 2;
    return {
      x1: 50 + Math.cos(angle) * outerR,
      y1: 50 + Math.sin(angle) * outerR,
      x2: 50 + Math.cos(angle) * innerR,
      y2: 50 + Math.sin(angle) * innerR,
      delay: i * 0.02,
    };
  });

  return (
    <div
      className="absolute inset-0 z-20 flex items-center justify-center"
      style={{
        opacity: coreOpacity * (1 - fadeOut),
        willChange: 'opacity',
      }}
    >
      {/* Convergence rays */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="ray-glow">
            <feGaussianBlur stdDeviation="0.3" />
            <feComposite in="SourceGraphic" operator="over" />
          </filter>
          <radialGradient id="core-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--energy-cyan)" stopOpacity="0.8" />
            <stop offset="40%" stopColor="var(--energy-violet)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>

        {rays.map((ray, i) => {
          const lineProgress = Math.max(0, Math.min(1, (phase5 - ray.delay) / 0.8));
          const currentX1 = ray.x1 + (ray.x2 - ray.x1) * (1 - lineProgress) * 0.7;
          const currentY1 = ray.y1 + (ray.y2 - ray.y1) * (1 - lineProgress) * 0.7;

          return (
            <line
              key={`ray-${i}`}
              x1={currentX1}
              y1={currentY1}
              x2={ray.x2}
              y2={ray.y2}
              stroke="var(--energy-cyan)"
              strokeWidth="0.12"
              strokeOpacity={lineProgress * 0.6}
              filter="url(#ray-glow)"
            />
          );
        })}

        {/* Core glow */}
        <circle
          cx="50" cy="50"
          r={3 + phase5 * 5}
          fill="url(#core-gradient)"
          opacity={phase5 * 0.8}
        />
        <circle
          cx="50" cy="50"
          r={1.5 + phase5 * 2}
          fill="var(--energy-cyan)"
          opacity={phase5 * 0.3}
        />
      </svg>

      {/* Core pulsing ring */}
      <div
        className="absolute rounded-full border-2 border-energy-cyan"
        style={{
          width: `${80 + phase5 * 40}px`,
          height: `${80 + phase5 * 40}px`,
          opacity: phase5 * 0.4,
          boxShadow: `0 0 40px var(--energy-cyan), 0 0 80px var(--energy-cyan), inset 0 0 40px var(--energy-cyan)`,
          transform: `scale(${coreScale})`,
          animation: phase5 > 0.5 ? 'pulse 2s ease-in-out infinite' : 'none',
        }}
      />

      {/* Inner bright core */}
      <div
        className="absolute w-6 h-6 rounded-full"
        style={{
          background: 'var(--energy-cyan)',
          boxShadow: `0 0 30px var(--energy-cyan), 0 0 60px var(--energy-cyan), 0 0 120px var(--energy-violet)`,
          opacity: phase5 * 0.9,
          transform: `scale(${coreScale})`,
        }}
      />

      {/* SYSTEM THINKING text */}
      <div
        className="absolute flex flex-col items-center gap-4 pointer-events-none"
        style={{
          opacity: textOpacity,
          transform: `translateY(${60 + phase5 * 20}px)`,
        }}
      >
        <span className="font-mono text-xs tracking-[0.5em] text-energy-cyan uppercase">
          The Core
        </span>
        <h2
          className="font-display text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight"
          style={{
            background: 'linear-gradient(135deg, var(--energy-cyan), var(--energy-violet))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: 'none',
            filter: `drop-shadow(0 0 30px var(--energy-cyan))`,
          }}
        >
          SYSTEM THINKING
        </h2>
      </div>
    </div>
  );
}
