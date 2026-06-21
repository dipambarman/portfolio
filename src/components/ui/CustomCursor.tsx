import { motion, useSpring, useMotionValue } from 'framer-motion';
import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorState, setCursorState] = useState<'default' | 'hover' | 'magnetic'>('default');
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  const mouseX = useMotionValue(window.innerWidth / 2);
  const mouseY = useMotionValue(window.innerHeight / 2);
  const cursorWidth = useMotionValue(12);
  const cursorHeight = useMotionValue(12);
  
  // Spring configuration for premium feel
  const springConfig = { stiffness: 400, damping: 28, mass: 0.5 };
  
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);
  const springWidth = useSpring(cursorWidth, springConfig);
  const springHeight = useSpring(cursorHeight, springConfig);

  useEffect(() => {
    let magneticElement: HTMLElement | null = null;
    let magneticRect: DOMRect | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      
      const target = e.target as HTMLElement;
      
      // Look for cursor attributes
      const cursorTarget = target.closest('[data-cursor]');
      const labelAttr = cursorTarget?.getAttribute('data-cursor-label');
      const isMagnetic = cursorTarget?.hasAttribute('data-cursor-magnetic');

      if (labelAttr) {
        setCursorLabel(labelAttr);
      } else {
        setCursorLabel(null);
      }

      if (isMagnetic && cursorTarget instanceof HTMLElement) {
        magneticElement = cursorTarget;
        magneticRect = magneticElement.getBoundingClientRect();
        setCursorState('magnetic');
      } else if (cursorTarget) {
        magneticElement = null;
        setCursorState('hover');
      } else {
        magneticElement = null;
        setCursorState('default');
      }

      if (magneticElement && magneticRect) {
        // Magnetic pull effect: cursor moves slightly towards the center of the element
        const centerX = magneticRect.left + magneticRect.width / 2;
        const centerY = magneticRect.top + magneticRect.height / 2;
        
        // Pull strength (0 = no pull, 1 = snapped to center)
        const strength = 0.5;
        
        const pulledX = e.clientX + (centerX - e.clientX) * strength;
        const pulledY = e.clientY + (centerY - e.clientY) * strength;
        
        mouseX.set(pulledX);
        mouseY.set(pulledY);
        
        // Expand cursor around the element
        cursorWidth.set(magneticRect.width + 20);
        cursorHeight.set(magneticRect.height + 20);
      } else {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
        
        if (cursorState === 'hover') {
          cursorWidth.set(60);
          cursorHeight.set(60);
        } else {
          cursorWidth.set(16);
          cursorHeight.set(16);
        }
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    
    // Handle scroll updates for magnetic rect
    const handleScroll = () => {
      if (magneticElement) {
        magneticRect = magneticElement.getBoundingClientRect();
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [mouseX, mouseY, cursorWidth, cursorHeight, cursorState]);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center mix-blend-difference"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
        width: springWidth,
        height: springHeight,
        opacity: isVisible ? 1 : 0,
      }}
    >
      {/* Dynamic Cursor Body */}
      <motion.div
        className="absolute inset-0 rounded-full bg-white transition-all duration-300 ease-out"
        animate={{
          opacity: cursorState === 'default' ? 1 : 0.1,
          scale: cursorState === 'default' ? 1 : 1,
          borderRadius: cursorState === 'magnetic' ? '12px' : '50%',
        }}
      />
      
      {/* Outer Ring / Border for Hover States */}
      <motion.div
        className="absolute inset-0 rounded-full border border-white/40 transition-all duration-300 ease-out"
        animate={{
          opacity: cursorState === 'hover' || cursorState === 'magnetic' ? 1 : 0,
          scale: cursorState === 'hover' ? 1 : 1.1,
          borderRadius: cursorState === 'magnetic' ? '16px' : '50%',
        }}
      />

      {/* Context Label */}
      <motion.span 
        className="absolute text-[9px] font-mono tracking-[0.2em] text-white whitespace-nowrap uppercase drop-shadow-md mix-blend-normal"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: cursorLabel ? 1 : 0, 
          scale: cursorLabel ? 1 : 0.8,
          y: cursorState === 'magnetic' ? -40 : 0
        }}
        transition={{ duration: 0.2 }}
      >
        {cursorLabel}
      </motion.span>
    </motion.div>
  );
}
