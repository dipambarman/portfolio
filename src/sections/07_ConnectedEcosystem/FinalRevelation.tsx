interface FinalRevelationProps {
  progress: number;
}

export function FinalRevelation({ progress }: FinalRevelationProps) {
  // Phase 6: 0.85 – 1.00
  const phase6 = progress > 0.85 ? Math.min(1, (progress - 0.85) / 0.15) : 0;
  
  const isVisible = progress > 0.83;
  
  if (!isVisible) return null;

  // Sub-phases within Phase 6
  const line1Opacity = Math.min(1, phase6 / 0.25); // "NOT PROJECTS." appears 0-25%
  const line2Opacity = phase6 > 0.2 ? Math.min(1, (phase6 - 0.2) / 0.25) : 0; // "A MIND." appears 20-45%
  const holdAndFade = phase6 > 0.55 ? Math.min(1, (phase6 - 0.55) / 0.15) : 0; // first pair fades 55-70%
  const finalAppear = phase6 > 0.65 ? Math.min(1, (phase6 - 0.65) / 0.25) : 0; // final text appears 65-90%

  const firstPairOpacity = Math.min(line1Opacity, line2Opacity) * (1 - holdAndFade);

  return (
    <div
      className="absolute inset-0 z-30 flex items-center justify-center"
      style={{ opacity: Math.min(1, (progress - 0.83) / 0.04) }}
    >
      {/* Black overlay to cover everything beneath */}
      <div
        className="absolute inset-0 bg-surface-void"
        style={{ opacity: Math.min(1, phase6 / 0.15) }}
      />

      {/* First pair: NOT PROJECTS. / A MIND. */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10"
        style={{ opacity: firstPairOpacity }}
      >
        <h2
          className="font-display text-4xl md:text-6xl lg:text-8xl font-bold text-text-primary tracking-tight"
          style={{
            opacity: line1Opacity,
            transform: `translateY(${(1 - line1Opacity) * 30}px)`,
            willChange: 'transform, opacity',
          }}
        >
          NOT PROJECTS.
        </h2>
        <h2
          className="font-display text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight"
          style={{
            color: 'var(--energy-cyan)',
            textShadow: `0 0 60px var(--energy-cyan), 0 0 120px var(--energy-cyan)`,
            opacity: line2Opacity,
            transform: `translateY(${(1 - line2Opacity) * 30}px)`,
            willChange: 'transform, opacity',
          }}
        >
          A MIND.
        </h2>
      </div>

      {/* Final revelation text */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-6 z-10 px-6"
        style={{
          opacity: finalAppear,
          transform: `translateY(${(1 - finalAppear) * 20}px)`,
        }}
      >
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-energy-cyan to-transparent mb-4" style={{ opacity: finalAppear }} />
        <p className="font-display text-xl md:text-3xl lg:text-4xl text-text-primary text-center leading-relaxed max-w-3xl tracking-tight">
          Every project is a <span className="text-energy-cyan">system</span>.
        </p>
        <p className="font-display text-xl md:text-3xl lg:text-4xl text-text-primary text-center leading-relaxed max-w-3xl tracking-tight">
          Every system tells a <span className="text-energy-violet">story</span>.
        </p>
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-energy-violet to-transparent mt-4" style={{ opacity: finalAppear }} />
      </div>
    </div>
  );
}
