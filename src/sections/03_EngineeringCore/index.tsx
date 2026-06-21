import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollStore } from '../../app/store/useScrollStore';
import { useEcosystemStore } from '../../app/store/useEcosystemStore';

gsap.registerPlugin(ScrollTrigger);

export default function EngineeringCoreSection() {
  const containerRef = useRef<HTMLElement>(null);
  const setActiveSection = useScrollStore((state) => state.setActiveSection);
  const setScrollPhase = useEcosystemStore((state) => state.setScrollPhase);

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    
    // Simple scroll trigger — NO PINNING. Just tracks which section is active.
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => {
        setActiveSection('engineering-core');
        setScrollPhase('expanding');
      },
      onEnterBack: () => {
        setActiveSection('engineering-core');
        setScrollPhase('expanding');
      },
      onLeave: () => setScrollPhase('converging'),
      onLeaveBack: () => setScrollPhase('hidden'),
    });

    return () => {
      trigger.kill();
    };
  }, [setActiveSection, setScrollPhase]);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden py-24 md:py-0"
    >
      {/* Simple centered text — no overlapping, no pinning */}
      <div className="flex flex-col items-center justify-center z-20 px-6 text-center gap-8">
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-text-primary font-bold tracking-tight leading-tight">
          Systems Thinking<br/>
          <span className="text-energy-cyan">Became Engineering.</span>
        </h2>
        <p className="text-text-secondary font-sans text-base md:text-lg max-w-xl leading-relaxed">
          From animation to storytelling, from storytelling to systems thinking — 
          every project is built on a foundation of understanding how things connect.
        </p>
      </div>
    </section>
  );
}
