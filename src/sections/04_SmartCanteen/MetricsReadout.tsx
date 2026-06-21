import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function MetricsReadout() {
  const [latency, setLatency] = useState(12);

  // Simulate live data fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(10 + Math.floor(Math.random() * 8));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute right-8 bottom-8 z-10 flex gap-4 pointer-events-none">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="glass-panel px-4 py-2 rounded flex flex-col items-end"
      >
        <span className="text-xs font-mono text-text-tertiary">WS_LATENCY</span>
        <span className="text-sm font-mono text-energy-cyan">{latency}ms</span>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-panel px-4 py-2 rounded flex flex-col items-end"
      >
        <span className="text-xs font-mono text-text-tertiary">THROUGHPUT</span>
        <span className="text-sm font-mono text-text-primary">1.2k req/s</span>
      </motion.div>
    </div>
  );
}
