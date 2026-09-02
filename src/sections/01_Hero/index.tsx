import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[140%] h-[70%] bg-[radial-gradient(ellipse_at_center,_rgba(196,181,253,0.06)_0%,_rgba(103,232,249,0.03)_30%,_transparent_70%)]" />
        <div className="absolute bottom-0 left-0 w-full h-[40%] bg-gradient-to-t from-surface-void to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-4xl">
        
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-surface-border bg-surface-base/60 text-text-secondary font-mono text-xs tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            Open to opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="type-hero text-text-primary uppercase tracking-tighter"
        >
          Dipam Barman
        </motion.h1>

        {/* Tagline — full sass */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-5 text-lg md:text-xl lg:text-2xl text-text-secondary font-sans font-light leading-relaxed max-w-2xl"
        >
          I build things that actually work — and make them look good doing it.{' '}
          <span className="text-accent">Full-stack engineer</span> who treats every pixel like it matters.
        </motion.p>

        {/* Subtle tech stack */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 flex items-center gap-3 text-text-tertiary font-mono text-xs tracking-wider"
        >
          <span>React</span>
          <span className="text-accent/40">·</span>
          <span>TypeScript</span>
          <span className="text-accent/40">·</span>
          <span>Node.js</span>
          <span className="text-accent/40">·</span>
          <span>System Design</span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#work"
            className="px-8 py-3.5 bg-accent text-text-inverse font-display font-semibold text-sm tracking-wide rounded-full hover:bg-accent-bright hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            See my work
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 border border-surface-border text-text-primary font-display font-medium text-sm tracking-wide rounded-full hover:border-accent/40 hover:text-accent transition-all duration-200"
          >
            Get in touch
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-text-ghost font-mono text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} className="text-text-ghost" />
        </motion.div>
      </motion.div>
    </section>
  );
}
