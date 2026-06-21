import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollStore } from '../../app/store/useScrollStore';
import { useProjectStore } from '../../app/store/useProjectStore';

gsap.registerPlugin(ScrollTrigger);

export default function EmployeeRewardSection() {
  const containerRef = useRef<HTMLElement>(null);
  const setActiveSection = useScrollStore((state) => state.setActiveSection);
  const setActiveProject = useProjectStore((state) => state.setActiveProject);

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => setActiveSection('employee-reward'),
      onEnterBack: () => setActiveSection('employee-reward'),
    });

    return () => trigger.kill();
  }, [setActiveSection]);

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Single centered content — no absolute positioned panels */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        <span className="font-mono text-sm text-text-tertiary tracking-[0.3em] uppercase">
          Case Study // 02
        </span>
        <h2 className="text-4xl md:text-6xl font-display font-bold text-text-primary tracking-tight">
          Employee Rewards <span className="text-energy-violet">and Recognitions</span>
        </h2>
        <p className="text-text-secondary font-sans text-base md:text-lg max-w-xl leading-relaxed">
          A scalable, event-driven microservices platform enabling peer-to-peer recognition, automated digital wallet settlements, and rich engagement analytics.
        </p>

        <button
          onClick={() => setActiveProject('employee-reward')}
          className="mt-6 px-10 py-4 bg-surface-elevated/60 backdrop-blur-md rounded-full border border-energy-violet/30 text-energy-violet font-mono text-sm uppercase tracking-widest hover:bg-energy-violet/10 hover:border-energy-violet/60 transition-all duration-300"
          data-cursor-label="ENTER"
          data-cursor-magnetic
        >
          View Project →
        </button>
      </div>
    </section>
  );
}
