import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollStore } from '../../app/store/useScrollStore';
import { useProjectStore } from '../../app/store/useProjectStore';

gsap.registerPlugin(ScrollTrigger);

export default function SmartCanteenSection() {
  const containerRef = useRef<HTMLElement>(null);
  const setActiveSection = useScrollStore((state) => state.setActiveSection);
  const setActiveProject = useProjectStore((state) => state.setActiveProject);

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => setActiveSection('smart-canteen'),
      onEnterBack: () => setActiveSection('smart-canteen'),
    });

    return () => {
      trigger.kill();
    };
  }, [setActiveSection]);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden py-24 md:py-0"
    >
      {/* Single centered content block — no floating absolute panels */}
      <div className="relative z-20 flex flex-col items-center gap-6 px-6 text-center">
        <span className="font-mono text-sm text-text-tertiary tracking-[0.3em] uppercase">
          Case Study // 01
        </span>
        <h2 className="text-4xl md:text-6xl font-display font-bold text-text-primary tracking-tight">
          Smart Canteen <span className="text-energy-cyan">Ecosystem</span>
        </h2>
        <p className="text-text-secondary font-sans text-base md:text-lg max-w-xl leading-relaxed">
          A distributed order orchestration system that reduced queue wait times by 85% through peak-load prediction and vendor load-balancing.
        </p>
        <button
          onClick={() => setActiveProject('smart-canteen')}
          className="mt-4 px-10 py-4 bg-surface-elevated/60 backdrop-blur-md rounded-full border border-energy-cyan/30 text-energy-cyan font-mono text-sm uppercase tracking-widest hover:bg-energy-cyan/10 hover:border-energy-cyan/60 transition-all duration-300"
          data-cursor-label="ENTER"
          data-cursor-magnetic
        >
          View Project →
        </button>
      </div>
    </section>
  );
}
