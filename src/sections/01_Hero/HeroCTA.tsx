import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export function HeroCTA() {
  const [isClicked, setIsClicked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (isClicked) return;
    setIsClicked(true);
    
    // Wait for the cinematic text to read, then scroll
    setTimeout(() => {
      window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
      });
      // Reset after scroll finishes
      setTimeout(() => setIsClicked(false), 1000);
    }, 2500);
  };

  return (
    <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center z-50 pointer-events-auto">
      <AnimatePresence mode="wait">
        {!isClicked ? (
          <motion.button
            key="orb"
            onClick={handleClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            data-cursor-magnetic
            data-cursor-label="ENTER THE SYSTEM"
            className="relative flex items-center justify-center w-16 h-16 rounded-full group"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0, transition: { duration: 0.4 } }}
            transition={{ delay: 2, duration: 0.8, type: 'spring' }}
          >
            {/* Core Orb */}
            <motion.div 
              className="absolute inset-0 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.8)]"
              animate={{
                scale: isHovered ? 1.2 : 1,
              }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
            {/* Pulsing Aura */}
            <motion.div 
              className="absolute inset-0 rounded-full bg-white opacity-20"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.2, 0, 0.2]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          </motion.button>
        ) : (
          <motion.div
            key="dialogue"
            className="flex items-center justify-center"
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <p className="font-display text-2xl md:text-3xl tracking-wide text-white text-glow text-center">
              "Every system starts with a problem."
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
