import { useMemo } from 'react';

interface ProjectCardsProps {
  progress: number; // 0 to 1
}

const PROJECTS = [
  {
    name: 'Smart Canteen',
    color: 'cyan',
    tags: ['React Native', 'Node.js', 'PostgreSQL', 'Socket.IO', 'Razorpay'],
    desc: 'Real-time order orchestration',
  },
  {
    name: 'Employee Rewards',
    color: 'violet',
    tags: ['Next.js', 'FastAPI', 'Redis', 'OAuth2', 'Kubernetes'],
    desc: 'Enterprise engagement platform',
  },
  {
    name: 'DevLoop',
    color: 'emerald',
    tags: ['Laravel 12', 'PHP 8.3', 'Blade', 'Tailwind', 'MySQL'],
    desc: 'Developer collaboration platform',
  },
  {
    name: 'Flashback',
    color: 'rose',
    tags: ['React', 'Express', 'MongoDB', 'Cloudinary', 'JWT'],
    desc: 'Event management system',
  },
];

export function ProjectCards({ progress }: ProjectCardsProps) {
  // Phase 1: 0.00 – 0.15 → cards appear
  // Phase 2: 0.15 – 0.30 → cards dissolve
  
  const phase1 = Math.min(1, progress / 0.15); // 0→1 during phase 1
  const phase2 = progress > 0.15 ? Math.min(1, (progress - 0.15) / 0.15) : 0; // 0→1 during phase 2
  
  // Visibility: appear in phase 1, dissolve in phase 2
  const cardOpacity = phase1 * (1 - phase2);
  const cardScale = 0.8 + phase1 * 0.2 - phase2 * 0.3;
  const cardBlur = phase2 * 25;
  
  // Shake intensity increases during phase 2
  const shakeIntensity = phase2 * 8;

  // Tags detach during phase 2
  const tagDetach = phase2;

  // Overall visibility
  const isVisible = progress < 0.32;

  const shakeKeyframes = useMemo(() => {
    if (shakeIntensity <= 0) return {};
    return {
      transform: `scale(${cardScale}) translate(${(Math.random() - 0.5) * shakeIntensity}px, ${(Math.random() - 0.5) * shakeIntensity}px)`,
    };
  }, [cardScale, shakeIntensity]);

  if (!isVisible) return null;

  return (
    <div 
      className="absolute inset-0 flex items-center justify-center z-10"
      style={{ opacity: cardOpacity }}
    >
      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 px-6">
        {PROJECTS.map((project, i) => {
          const staggerDelay = i * 0.05;
          const staggeredPhase1 = Math.max(0, Math.min(1, (phase1 - staggerDelay) / (1 - staggerDelay)));

          return (
            <div
              key={project.name}
              className="relative w-72 md:w-80"
              style={{
                opacity: staggeredPhase1 * (1 - phase2),
                filter: `blur(${cardBlur}px)`,
                ...shakeKeyframes,
                transition: 'none',
                willChange: 'transform, opacity, filter',
              }}
            >
              {/* Card */}
              <div
                className="glass-structural rounded-2xl p-6 md:p-8 flex flex-col gap-4 relative overflow-hidden"
                style={{
                  borderColor: `var(--energy-${project.color})`,
                  boxShadow: `0 0 ${30 + phase2 * 40}px rgba(var(--energy-${project.color}-rgb, 0,0,0), ${0.1 + phase2 * 0.3})`,
                }}
              >
                {/* Glitch line during dissolution */}
                {phase2 > 0.3 && (
                  <div 
                    className="absolute left-0 right-0 h-px"
                    style={{ 
                      top: `${Math.random() * 100}%`,
                      background: `var(--energy-${project.color})`,
                      opacity: phase2 * 0.8,
                    }} 
                  />
                )}

                <div className="flex flex-col gap-2">
                  <span 
                    className="font-mono text-xs tracking-widest uppercase"
                    style={{ color: `var(--energy-${project.color})` }}
                  >
                    {project.desc}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-text-primary">
                    {project.name}
                  </h3>
                </div>

                {/* Tags that detach */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, j) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-3 py-1 rounded-full border border-surface-border text-text-secondary"
                      style={{
                        transform: `translate(${tagDetach * (Math.sin(j * 2.1) * 60)}px, ${tagDetach * (Math.cos(j * 1.7) * 40 - 20)}px) rotate(${tagDetach * (j * 15 - 30)}deg)`,
                        opacity: 1 - tagDetach * 0.6,
                        transition: 'none',
                        willChange: 'transform, opacity',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
