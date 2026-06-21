import { motion } from 'framer-motion';
import { useState } from 'react';

export function TerminalInterface() {
  const [inputValue, setInputValue] = useState('');
  const [step, setStep] = useState(0);

  const steps = [
    "I don't collect projects. I build systems.",
    "The next system hasn't been built yet.",
    "Initialize communication sequence?"
  ];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (step < steps.length) {
        setStep(s => s + 1);
        setInputValue('');
      } else {
        // Handle form submission (mailto or API)
        window.location.href = `mailto:hello@dipambarman.com?subject=System Initialization&body=${inputValue}`;
      }
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-auto p-8">
      <div className="max-w-2xl w-full flex flex-col gap-8">
        
        <div className="flex flex-col gap-4 text-center mb-8">
          {steps.map((text, i) => (
            <motion.h2
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={step >= i ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5 }}
              className={`text-3xl md:text-5xl font-display font-bold ${i === steps.length - 1 ? 'text-energy-cyan' : 'text-text-primary'}`}
            >
              {text}
            </motion.h2>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={step >= steps.length ? { opacity: 1 } : { opacity: 0 }}
          data-cursor="connect"
          className="w-full glass-panel p-1 rounded-full border border-surface-border flex items-center shadow-2xl cursor-magnetic hover:border-energy-cyan transition-colors"
        >
          <span className="text-energy-cyan font-mono pl-6 pr-4">{'>'}</span>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={step >= steps.length ? "Enter your transmission..." : ""}
            className="flex-1 bg-transparent border-none outline-none text-text-primary font-mono py-4 px-2"
            disabled={step < steps.length}
          />
        </motion.div>
        
        {step >= steps.length && (
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.5 }}
            className="text-center text-xs font-mono text-text-tertiary"
          >
            PRESS [ENTER] TO TRANSMIT
          </motion.p>
        )}
      </div>
    </div>
  );
}
