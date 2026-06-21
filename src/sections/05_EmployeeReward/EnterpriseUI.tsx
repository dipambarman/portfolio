import { motion } from 'framer-motion';

export function EnterpriseUI() {
  return (
    <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-10 w-80 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        data-cursor="inspect"
        className="glass-panel p-6 rounded-xl border border-surface-border relative overflow-hidden pointer-events-auto cursor-magnetic hover:border-energy-violet transition-colors"
      >
        <h3 className="text-sm font-mono text-energy-violet mb-2">CASE STUDY // 02</h3>
        <h2 className="text-2xl font-display font-bold text-text-primary mb-4">Enterprise Rewards</h2>
        <p className="text-text-secondary font-sans text-sm leading-relaxed">
          A scalable business system for automated employee recognition. Processed over 50,000 micro-transactions across departments with role-based access control.
        </p>
      </motion.div>

      {/* Mock Dashboard Widget */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="glass-panel p-4 rounded-xl border border-surface-border flex flex-col gap-3"
      >
        <div className="flex justify-between items-center pb-3 border-b border-surface-border">
          <span className="text-xs font-mono text-text-secondary">SYSTEM_HEALTH</span>
          <span className="text-xs font-mono text-energy-cyan">OPTIMAL</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-text-primary">Active Sessions</span>
          <span className="font-mono text-text-primary">1,204</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-text-primary">DB Sync</span>
          <span className="font-mono text-energy-violet">99.9%</span>
        </div>
      </motion.div>
    </div>
  );
}
