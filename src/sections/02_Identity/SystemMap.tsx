import { motion } from 'framer-motion';

interface Props {
  activeStage: number;
}

const mapNodes = [
  "Problem", "Research", "Architecture", "Development", "Experience", "Impact"
];

export function SystemMap({ activeStage }: Props) {
  if (activeStage < 5) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-auto bg-surface-void/50 backdrop-blur-sm"
    >
      <h3 className="text-2xl font-display text-text-secondary mb-16 uppercase tracking-widest">
        The System Process
      </h3>
      
      <div className="flex items-center gap-4 md:gap-8 max-w-5xl w-full px-8 overflow-x-auto pb-8">
        {mapNodes.map((node, i) => (
          <div key={node} className="flex items-center flex-shrink-0 group relative">
            {/* The Node */}
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1, type: 'spring' }}
              className="w-32 h-32 rounded-full border border-surface-border bg-surface-elevated flex items-center justify-center cursor-pointer transition-colors duration-300 group-hover:border-energy-cyan group-hover:bg-energy-cyan/10"
            >
              <span className="text-sm font-sans font-medium text-text-primary uppercase tracking-wider group-hover:text-energy-cyan transition-colors">
                {node}
              </span>
            </motion.div>

            {/* Connecting Line (except last) */}
            {i < mapNodes.length - 1 && (
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="w-8 md:w-16 h-px bg-surface-border origin-left"
              />
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
