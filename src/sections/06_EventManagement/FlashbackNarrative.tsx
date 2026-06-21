import { motion } from 'framer-motion';

export function FlashbackNarrative() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none text-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl flex flex-col gap-6"
      >
        <span className="text-xs font-mono text-text-tertiary tracking-[0.3em] uppercase">
          Flashback // The Origin
        </span>
        <h2 className="text-4xl md:text-5xl font-display font-light text-text-primary leading-tight">
          Great experiences require great systems.
        </h2>
        <p className="text-text-secondary font-sans text-base md:text-lg leading-relaxed">
          Before the complex enterprise architecture, there was a simple realization: manual coordination of fragmented events creates chaos. This project was the foundation of understanding how software orchestrates people.
        </p>
      </motion.div>
    </div>
  );
}
