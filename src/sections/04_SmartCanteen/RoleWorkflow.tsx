import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const roles = ['STUDENT', 'VENDOR', 'ADMIN'];

const flows = {
  'STUDENT': [
    { step: 'BROWSE', desc: 'Menu & Cart' },
    { step: 'SMARTPASS', desc: 'Auto Discounts' },
    { step: 'PAY', desc: 'Wallet / Razorpay' },
    { step: 'TRACK', desc: 'WebSocket Live' },
    { step: 'PICKUP', desc: 'QR Verification' }
  ],
  'VENDOR': [
    { step: 'DASHBOARD', desc: 'View Orders' },
    { step: 'CONFIRM', desc: 'Accept Order' },
    { step: 'PREPARE', desc: 'Update Status' },
    { step: 'READY', desc: 'Notify Student' },
    { step: 'COMPLETE', desc: 'Scan QR Code' }
  ],
  'ADMIN': [
    { step: 'DASHBOARD', desc: 'Access Control' },
    { step: 'MONITOR', desc: 'Live Revenue' },
    { step: 'ANALYTICS', desc: 'Sales Trends' },
    { step: 'USERS', desc: 'Account Mgmt' },
    { step: 'SECURE', desc: 'Data Integrity' }
  ]
};

export function RoleWorkflow() {
  const [activeRole, setActiveRole] = useState<'STUDENT' | 'VENDOR' | 'ADMIN'>('STUDENT');

  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">Role-Based Workflows</span>
        <h2 className="type-title text-text-primary">Three roles. One synchronized ecosystem.</h2>
      </div>

      <div className="flex gap-4 border-b border-surface-border pb-4 mt-6">
        {roles.map((role) => (
          <button
            key={role}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            onClick={() => setActiveRole(role as any)}
            className={`type-system px-4 py-2 rounded transition-all duration-300 relative ${
              activeRole === role ? 'text-energy-cyan' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {role}
            {activeRole === role && (
              <motion.div 
                layoutId="role-underline" 
                className="absolute bottom-[-17px] left-0 right-0 h-0.5 bg-energy-cyan glow-2" 
              />
            )}
          </button>
        ))}
      </div>

      <div className="relative w-full py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRole}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0"
          >
            {flows[activeRole].map((item, i, arr) => (
              <React.Fragment key={item.step}>
                <div className="flex flex-col items-center gap-4 reality-bend">
                  <div className="w-20 h-20 rounded-full glass-focused border-energy-cyan flex items-center justify-center reality-bend-content group hover:glow-3 transition-shadow duration-300">
                    <span className="type-system text-text-primary">{item.step}</span>
                  </div>
                  <span className="type-system text-text-secondary text-center max-w-[100px]">{item.desc}</span>
                </div>
                {i < arr.length - 1 && (
                  <div className="hidden md:flex h-[1px] flex-1 bg-surface-border mx-4 relative overflow-hidden">
                    <motion.div 
                      className="absolute top-0 left-0 bottom-0 w-1/3 bg-energy-cyan/50 blur-[2px]"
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
