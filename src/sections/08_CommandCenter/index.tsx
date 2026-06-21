import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollStore } from '../../app/store/useScrollStore';
import { useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

export default function CommandCenterSection() {
  const containerRef = useRef<HTMLElement>(null);
  const setActiveSection = useScrollStore((state) => state.setActiveSection);
  const [inputValue, setInputValue] = useState('');

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => setActiveSection('command-center'),
      onEnterBack: () => setActiveSection('command-center'),
    });

    return () => trigger.kill();
  }, [setActiveSection]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      const url = `https://mail.google.com/mail/?view=cm&fs=1&to=dipambarman3@gmail.com&su=System%20Initialization&body=${encodeURIComponent(inputValue)}`;
      window.open(url, '_blank');
    }
  };

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden py-24 md:py-0"
    >
      <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center max-w-2xl w-full">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold text-text-primary tracking-tight">
          The next system<br/>
          <span className="text-energy-cyan">hasn't been built yet.</span>
        </h2>
        <p className="text-text-secondary font-sans text-sm sm:text-base md:text-lg leading-relaxed">
          I don't collect projects. I build systems. Let's build one together.
        </p>
        
        {/* Terminal-style input */}
        <div className="w-full max-w-lg mt-4 bg-surface-elevated/60 backdrop-blur-md p-1 rounded-full border border-surface-border flex items-center hover:border-energy-cyan/40 transition-colors duration-300">
          <span className="text-energy-cyan font-mono pl-6 pr-4">{'>'}</span>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter your message..."
            className="flex-1 bg-transparent border-none outline-none text-text-primary font-mono py-4 px-2 text-sm"
          />
        </div>
        <p className="text-xs font-mono text-text-tertiary">
          PRESS [ENTER] TO TRANSMIT
        </p>
      </div>
    </section>
  );
}
