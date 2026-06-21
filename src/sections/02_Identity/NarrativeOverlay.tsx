import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  activeStage: number;
}

const stages = [
  {
    id: 1,
    title: "Animation taught me storytelling.",
    tags: ["Motion", "Creativity", "Perception"]
  },
  {
    id: 2,
    title: "Engineering taught me systems.",
    tags: ["Architecture", "Logic", "Scalability"]
  },
  {
    id: 3,
    title: "Development taught me execution.",
    tags: ["APIs", "Databases", "Full Stack"]
  },
  {
    id: 4,
    title: "Storytelling + Engineering + Execution",
    subtitle: "SYSTEM THINKING"
  }
];

export function NarrativeOverlay({ activeStage }: Props) {
  const current = stages.find(s => s.id === activeStage);

  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none p-8 text-center">
      <AnimatePresence mode="wait">
        {current && activeStage < 5 && (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 30, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -30, filter: 'blur(5px)' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col items-center gap-6"
          >
            <h2 className="text-4xl md:text-6xl font-display font-light text-text-primary tracking-tight max-w-3xl text-center leading-tight">
              {current.title}
            </h2>
            
            {current.subtitle && (
              <motion.h1 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-4xl md:text-6xl font-bold text-energy-rose tracking-tighter mt-6 uppercase"
              >
                {current.subtitle}
              </motion.h1>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
