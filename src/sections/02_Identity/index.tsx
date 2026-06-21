import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollStore } from '../../app/store/useScrollStore';

gsap.registerPlugin(ScrollTrigger);

export default function IdentitySection() {
  const containerRef = useRef<HTMLElement>(null);
  const setActiveSection = useScrollStore((state) => state.setActiveSection);

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    
    // We only use ScrollTrigger to update the active section state.
    // NO PINNING, NO SCRUBBING. This makes it a clean, sticky 100vh page.
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => setActiveSection('identity'),
      onEnterBack: () => setActiveSection('identity'),
    });

    return () => {
      trigger.kill();
    };
  }, [setActiveSection]);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen w-full flex items-center justify-center overflow-x-hidden py-24 md:py-0"
    >
      <div className="grid-container w-full h-full flex flex-col justify-center gap-12 pointer-events-auto">
        
        {/* Header section with clean, cinematic typography */}
        <div className="flex flex-col gap-4">
          <span className="text-energy-rose font-mono text-sm tracking-[0.3em] uppercase">
            Identity // 01
          </span>
          <h2 className="text-4xl md:text-7xl lg:text-8xl font-display font-bold text-text-primary uppercase tracking-tighter leading-[0.9]">
            Architecting <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-energy-rose to-energy-amber">
              Digital Systems
            </span>
          </h2>
        </div>

        {/* Clean, static grid with important details instead of messy animations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          
          <div className="glass-ambient p-8 rounded-xl border-l-4 border-l-energy-rose/50 hover:border-l-energy-rose hover:bg-surface-elevated transition-all duration-300" data-cursor="inspect">
            <h3 className="text-xl font-display text-text-primary mb-4 font-bold tracking-wide">The Core</h3>
            <p className="text-text-secondary font-sans leading-relaxed text-sm">
              Specialized in building scalable, resilient front-end architectures that bridge the gap between complex backend systems and intuitive user experiences.
            </p>
          </div>

          <div className="glass-ambient p-8 rounded-xl border-l-4 border-l-energy-amber/50 hover:border-l-energy-amber hover:bg-surface-elevated transition-all duration-300" data-cursor="inspect">
            <h3 className="text-xl font-display text-text-primary mb-4 font-bold tracking-wide">The Arsenal</h3>
            <div className="flex flex-wrap gap-2">
              {['TypeScript', 'React', 'WebGL/Three.js', 'System Design', 'Performance Architecture'].map(tech => (
                <span key={tech} className="px-3 py-1.5 bg-surface-base border border-surface-border rounded-md text-xs font-mono text-text-secondary">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-ambient p-8 rounded-xl border-l-4 border-l-energy-emerald/50 hover:border-l-energy-emerald hover:bg-surface-elevated transition-all duration-300" data-cursor="inspect">
            <h3 className="text-xl font-display text-text-primary mb-4 font-bold tracking-wide">The Philosophy</h3>
            <p className="text-text-secondary font-sans leading-relaxed text-sm">
              Every interface is a system. I focus on component-driven development, state management at scale, and ruthless optimization for premium experiences.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
