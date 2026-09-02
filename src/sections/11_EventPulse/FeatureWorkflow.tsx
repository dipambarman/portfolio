import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const modules = ['BOOKING', 'PAYMENT', 'THEME'];

const flows = {
  'BOOKING': [
    { step: 'CATALOG', desc: 'Select Theme' },
    { step: 'DATES', desc: 'Check Slot' },
    { step: 'CALCULATE', desc: 'Add-ons & Price' },
    { step: 'RESERVE', desc: 'Hold Booking' },
    { step: 'CONFIRM', desc: 'Sync Status' }
  ],
  'PAYMENT': [
    { step: 'ORDER', desc: 'Razorpay ID' },
    { step: 'MODAL', desc: 'Checkout' },
    { step: 'VERIFY', desc: 'HMAC SHA-256' },
    { step: 'SETTLE', desc: 'Update DB' },
    { step: 'NOTIFY', desc: 'Publish Event' }
  ],
  'THEME': [
    { step: 'BROWSE', desc: 'Categories' },
    { step: 'DETAILS', desc: 'Pricing Model' },
    { step: 'ADMIN', desc: 'CRUD Theme' },
    { step: 'ADDON', desc: 'Manage Services' },
    { step: 'AUDIT', desc: 'Log Changes' }
  ]
};

export function FeatureWorkflow() {
  const [activeModule, setActiveModule] = useState<'BOOKING' | 'PAYMENT' | 'THEME'>('BOOKING');

  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">Feature Workflows</span>
        <h2 className="type-title text-text-primary">Seamless Service Interaction.</h2>
      </div>

      <div className="flex gap-4 border-b border-surface-border pb-4 mt-6">
        {modules.map((mod) => (
          <button
            key={mod}
            onClick={() => setActiveModule(mod as 'BOOKING' | 'PAYMENT' | 'THEME')}
            className={`type-system px-4 py-2 rounded transition-all duration-300 relative ${
              activeModule === mod ? 'text-warning' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {mod}
            {activeModule === mod && (
              <motion.div 
                layoutId="module-underline" 
                className="absolute bottom-[-17px] left-0 right-0 h-0.5 bg-warning glow-2" 
              />
            )}
          </button>
        ))}
      </div>

      <div className="relative w-full py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeModule}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0"
          >
            {flows[activeModule].map((item, i, arr) => (
              <React.Fragment key={item.step}>
                <div className="flex flex-col items-center gap-4 reality-bend">
                  <div className="w-20 h-20 rounded-full glass-focused border-warning flex items-center justify-center reality-bend-content group hover:glow-3 transition-shadow duration-300">
                    <span className="type-system text-text-primary">{item.step}</span>
                  </div>
                  <span className="type-system text-text-secondary text-center max-w-[100px]">{item.desc}</span>
                </div>
                {i < arr.length - 1 && (
                  <div className="hidden md:flex h-[1px] flex-1 bg-surface-border mx-4 relative overflow-hidden">
                    <motion.div 
                      className="absolute top-0 left-0 bottom-0 w-1/3 bg-warning/50 blur-[2px]"
                      animate={{ x: ['-100%', '300%'] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear", delay: i * 0.2 }}
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
