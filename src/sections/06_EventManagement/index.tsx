import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollStore } from '../../app/store/useScrollStore';

gsap.registerPlugin(ScrollTrigger);

export default function EventManagementSection() {
  const containerRef = useRef<HTMLElement>(null);
  const setActiveSection = useScrollStore((state) => state.setActiveSection);

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => setActiveSection('event-management'),
      onEnterBack: () => setActiveSection('event-management'),
    });

    return () => trigger.kill();
  }, [setActiveSection]);

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center max-w-2xl">
        <span className="font-mono text-sm text-text-tertiary tracking-[0.3em] uppercase">
          Flashback // The Origin
        </span>
        <h2 className="text-4xl md:text-6xl font-display font-bold text-text-primary leading-tight tracking-tight">
          Great experiences require<br/>
          <span className="text-energy-amber">great systems.</span>
        </h2>
        <p className="text-text-secondary font-sans text-base md:text-lg leading-relaxed">
          Before the complex enterprise architecture, there was a simple realization: 
          manual coordination of fragmented events creates chaos. This project was the 
          foundation of understanding how software orchestrates people.
        </p>
      </div>
    </section>
  );
}
