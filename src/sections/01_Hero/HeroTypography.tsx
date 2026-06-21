import { motion } from 'framer-motion';

export function HeroTypography() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 2.0, // Wait for 3D to boot
      },
    },
  };

  const charVars = {
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
    show: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { type: 'spring' as const, stiffness: 200, damping: 20 }
    },
  };

  const words = 'DIPAM BARMAN'.split(' ');

  return (
    <div className="flex flex-col items-center justify-center pointer-events-none select-none z-10 w-full px-4">
      <motion.h1
        variants={containerVars}
        initial="hidden"
        animate="show"
        className="text-[13vw] sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold tracking-tighter text-text-primary m-0 uppercase leading-none flex flex-wrap justify-center gap-x-[3vw] sm:gap-x-6 w-full"
      >
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block whitespace-nowrap">
            {word.split('').map((char, charIndex) => (
              <motion.span 
                key={charIndex} 
                variants={charVars} 
                className="inline-block"
                style={{ 
                  textShadow: '0 0 40px rgba(0, 240, 255, 0.4)',
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.2, duration: 1, ease: 'easeOut' }}
        className="text-sm sm:text-base md:text-xl text-text-secondary mt-6 font-sans tracking-widest uppercase text-center max-w-[90vw] sm:max-w-none"
      >
        Every project is a system. Every system tells a story.
      </motion.p>
    </div>
  );
}
