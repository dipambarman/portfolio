import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollStore } from '../../app/store/useScrollStore';
import { useProjectStore } from '../../app/store/useProjectStore';

gsap.registerPlugin(ScrollTrigger);

export default function DevLoopSection() {
  const containerRef = useRef<HTMLElement>(null);
  const setActiveSection = useScrollStore((state) => state.setActiveSection);
  const setActiveProject = useProjectStore((state) => state.setActiveProject);

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => setActiveSection('devloop'),
      onEnterBack: () => setActiveSection('devloop'),
    });

    return () => trigger.kill();
  }, [setActiveSection]);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden py-24 md:py-0"
    >
      {/* Single centered content block */}
      <div className="relative z-20 flex flex-col items-center gap-6 px-6 text-center">
        <span className="font-mono text-sm text-text-tertiary tracking-[0.3em] uppercase">
          Case Study // 03
        </span>
        <h2 className="text-4xl md:text-6xl font-display font-bold text-text-primary tracking-tight">
          DevLoop <span className="text-energy-emerald">Platform</span>
        </h2>
        <p className="text-text-secondary font-sans text-base md:text-lg max-w-xl leading-relaxed">
          A modern developer collaboration platform with project management, Kanban boards, task tracking, and real-time team workflows — built with Laravel 12.
        </p>
        <button
          onClick={() => setActiveProject('devloop')}
          className="mt-4 px-10 py-4 bg-surface-elevated/60 backdrop-blur-md rounded-full border border-energy-emerald/30 text-energy-emerald font-mono text-sm uppercase tracking-widest hover:bg-energy-emerald/10 hover:border-energy-emerald/60 transition-all duration-300"
          data-cursor-label="ENTER"
          data-cursor-magnetic
        >
          View Project →
        </button>
      </div>
    </section>
  );
}
