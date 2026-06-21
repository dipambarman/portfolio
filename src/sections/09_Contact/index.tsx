import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollStore } from '../../app/store/useScrollStore';
import { ContactLinks } from './ContactLinks';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const containerRef = useRef<HTMLElement>(null);
  const setActiveSection = useScrollStore((state) => state.setActiveSection);

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    
    // Find the nearest scrollable ancestor (the <main> element)
    const scrollContainer = containerRef.current.closest('main') || window;
    
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      scroller: scrollContainer === window ? undefined : scrollContainer,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => setActiveSection('contact'),
      onEnterBack: () => setActiveSection('contact'),
    });

    return () => trigger.kill();
  }, [setActiveSection]);

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none opacity-20">
         {/* Subtle background styling */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-energy-cyan/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 md:gap-12 px-6 text-center max-w-4xl w-full">
        <div className="flex flex-col gap-2 md:gap-4">
          <p className="text-energy-cyan font-mono text-xs md:text-base tracking-widest uppercase">
            [ End of Transmission ]
          </p>
          <h2 className="text-4xl md:text-7xl font-display font-bold text-text-primary tracking-tight">
            Thanks for visiting.
          </h2>
          <p className="text-text-secondary font-sans text-base md:text-xl leading-relaxed mt-2 md:mt-4 max-w-2xl mx-auto">
            Ready to build the next system? Let's connect.
          </p>
        </div>
        
        <ContactLinks />
        
        <div className="mt-8 md:mt-12 flex flex-col items-center gap-4 opacity-50 hover:opacity-100 transition-opacity">
          <p className="text-[10px] md:text-xs font-mono text-text-tertiary uppercase tracking-widest">
            © {new Date().getFullYear()} Dipam Barman. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
