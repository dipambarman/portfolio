import { motion } from 'framer-motion';

export function InteractiveModules() {
  return (
    <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col gap-8 z-10 max-w-sm pointer-events-auto">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        data-cursor="inspect"
        className="glass-panel p-6 rounded-xl border border-surface-border relative overflow-hidden group hover:border-energy-cyan transition-colors"
      >
        <div className="absolute top-0 left-0 w-1 h-full bg-energy-cyan" />
        <h3 className="text-sm font-mono text-energy-cyan mb-2">CASE STUDY // 01</h3>
        <h2 className="text-3xl font-display font-bold text-text-primary mb-4">Smart Canteen</h2>
        <p className="text-text-secondary font-sans text-sm leading-relaxed mb-6">
          Resolving campus chaos through a distributed order orchestration system. Reduced queue wait times by 85% by predicting peak loads and load-balancing vendor capacities.
        </p>
        
        <div className="flex flex-wrap gap-2">
          {['WebSockets', 'Redis', 'PostgreSQL', 'React'].map(tech => (
            <span key={tech} className="px-2 py-1 text-xs font-mono text-text-primary bg-surface-base rounded border border-surface-border">
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
