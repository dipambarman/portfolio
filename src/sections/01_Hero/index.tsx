import { useRef, useLayoutEffect } from 'react';
import { HeroOverlay } from './HeroOverlay';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollStore } from '../../app/store/useScrollStore';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const setActiveSection = useScrollStore((state) => state.setActiveSection);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => setActiveSection('hero'),
      onEnterBack: () => setActiveSection('hero'),
    });

    return () => {
      st.kill();
    };
  }, [setActiveSection]);

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden"
    >
      <HeroOverlay />
    </section>
  );
}
