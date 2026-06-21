import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const roles = ['EMPLOYEE', 'ADMIN'];

const flows = {
  'EMPLOYEE': [
    { step: 'LOGIN', desc: 'SSO via OIDC' },
    { step: 'RECOGNIZE', desc: 'Award Peers' },
    { step: 'EARN', desc: 'Wallet Credit' },
    { step: 'REDEEM', desc: 'Reward Catalog' },
    { step: 'NOTIFY', desc: 'Slack / Email' }
  ],
  'ADMIN': [
    { step: 'RBAC', desc: 'Access Control' },
    { step: 'APPROVE', desc: 'Reward Flow' },
    { step: 'MONITOR', desc: 'Engagement Data' },
    { step: 'ANALYTICS', desc: 'Dept Insights' },
    { step: 'AUDIT', desc: 'Security Logs' }
  ]
};

export function RoleWorkflow() {
  const [activeRole, setActiveRole] = useState<'EMPLOYEE' | 'ADMIN'>('EMPLOYEE');

  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">Role-Based Workflows</span>
        <h2 className="type-title text-text-primary">Two views. One unified ledger.</h2>
      </div>

      <div className="flex gap-4 border-b border-surface-border pb-4 mt-6">
        {roles.map((role) => (
          <button
            key={role}
            onClick={() => setActiveRole(role as 'EMPLOYEE' | 'ADMIN')}
            className={`type-system px-4 py-2 rounded transition-all duration-300 relative ${
              activeRole === role ? 'text-energy-violet' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {role}
            {activeRole === role && (
              <motion.div 
                layoutId="role-underline-2" 
                className="absolute bottom-[-17px] left-0 right-0 h-0.5 bg-energy-violet glow-2" 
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
                  <div className="w-20 h-20 rounded-full glass-focused border-energy-violet flex items-center justify-center reality-bend-content group hover:glow-3 transition-shadow duration-300">
                    <span className="type-system text-text-primary">{item.step}</span>
                  </div>
                  <span className="type-system text-text-secondary text-center max-w-[100px]">{item.desc}</span>
                </div>
                {i < arr.length - 1 && (
                  <div className="hidden md:flex h-[1px] flex-1 bg-surface-border mx-4 relative overflow-hidden">
                    <motion.div 
                      className="absolute top-0 left-0 bottom-0 w-1/3 bg-energy-violet/50 blur-[2px]"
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
