import { useRef, useState, useLayoutEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollStore } from '../../app/store/useScrollStore';
import { ProjectCards } from './ProjectCards';
import { NodeField } from './NodeField';
import { CoreConvergence } from './CoreConvergence';
import { FinalRevelation } from './FinalRevelation';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_DURATION = 16000; // 16 seconds total animation
const HOLD_AFTER_FINISH = 3000; // hold final frame for 3 seconds before auto-scroll

export default function ConnectedEcosystemSection() {
  const containerRef = useRef<HTMLElement>(null);
  const setActiveSection = useScrollStore((state) => state.setActiveSection);
  const [progress, setProgress] = useState(0);
  const [isPlayingUI, setIsPlayingUI] = useState(false);
  const isPlayingRef = useRef(false);
  const hasPlayedRef = useRef(false);
  const animFrameRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  // Easing function for cinematic feel
  const easeInOutCubic = (t: number) => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  // The animation loop
  const animate = useCallback((timestamp: number) => {
    if (!startTimeRef.current) startTimeRef.current = timestamp;
    const elapsed = timestamp - startTimeRef.current;
    const rawProgress = Math.min(1, elapsed / TOTAL_DURATION);
    const easedProgress = easeInOutCubic(rawProgress);

    setProgress(easedProgress);

    if (rawProgress < 1) {
      animFrameRef.current = requestAnimationFrame(animate);
    } else {
      // Animation complete — hold, then auto-scroll
      hasPlayedRef.current = true;
      isPlayingRef.current = false;
      setIsPlayingUI(false);
      setTimeout(() => {
        const nextSection = document.getElementById('command-center');
        if (nextSection) {
          nextSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, HOLD_AFTER_FINISH);
    }
  }, []);

  // Start animation when section becomes visible
  const startAnimation = useCallback(() => {
    if (isPlayingRef.current || hasPlayedRef.current) return;
    isPlayingRef.current = true;
    setIsPlayingUI(true);
    startTimeRef.current = 0;
    animFrameRef.current = requestAnimationFrame(animate);
  }, [animate]);

  // Detect when section is in view using reliable ScrollTrigger
  useLayoutEffect(() => {
    if (!containerRef.current) return;
    
    // Find the nearest scrollable ancestor (the <main> element)
    const scrollContainer = containerRef.current.closest('main') || window;

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      scroller: scrollContainer === window ? undefined : scrollContainer,
      start: 'top 50%', // Start when the top of the section reaches the middle of the viewport
      onEnter: () => {
        setActiveSection('connected-ecosystem');
        startAnimation();
      },
      onEnterBack: () => {
        setActiveSection('connected-ecosystem');
        startAnimation();
      },
      onLeave: () => {
        // Reset when user scrolls away
        hasPlayedRef.current = false;
        isPlayingRef.current = false;
        setIsPlayingUI(false);
        setProgress(0);
      },
      onLeaveBack: () => {
        // Reset when user scrolls away backwards
        hasPlayedRef.current = false;
        isPlayingRef.current = false;
        setIsPlayingUI(false);
        setProgress(0);
      }
    });

    return () => {
      trigger.kill();
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [setActiveSection, startAnimation]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Background grid that subtly appears */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(rgba(124,58,237,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124,58,237,0.08) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          opacity: progress > 0.1 ? Math.min(0.5, (progress - 0.1) * 3) : 0,
        }}
      />

      {/* Ambient radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, 
            rgba(0, 229, 255, ${0.02 + progress * 0.06}) 0%, 
            rgba(124, 58, 237, ${0.01 + progress * 0.03}) 30%, 
            transparent 70%)`,
        }}
      />

      {/* Phase 1 & 2: Project Cards */}
      <ProjectCards progress={progress} />

      {/* Phase 3 & 4: Node Field */}
      <NodeField progress={progress} />

      {/* Phase 5: Core Convergence */}
      <CoreConvergence progress={progress} />

      {/* Phase 6: Final Revelation */}
      <FinalRevelation progress={progress} />

      {/* Progress bar at bottom */}
      {isPlayingUI && progress < 1 && (
        <div className="absolute bottom-0 left-0 right-0 h-[2px] z-50">
          <div
            className="h-full bg-gradient-to-r from-energy-cyan to-energy-violet"
            style={{ width: `${progress * 100}%`, transition: 'width 0.1s linear' }}
          />
        </div>
      )}
    </section>
  );
}
