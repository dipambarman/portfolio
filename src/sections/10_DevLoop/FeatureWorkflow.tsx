import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const modules = ['PROJECTS', 'TASKS', 'KANBAN'];

const flows = {
  'PROJECTS': [
    { step: 'CREATE', desc: 'New Project' },
    { step: 'ASSIGN', desc: 'Team Members' },
    { step: 'TRACK', desc: 'Progress' },
    { step: 'DASH', desc: 'Dashboard' },
    { step: 'TIMELINE', desc: 'Activity Log' }
  ],
  'TASKS': [
    { step: 'CREATE', desc: 'Task CRUD' },
    { step: 'PRIORITY', desc: 'Level Set' },
    { step: 'ASSIGN', desc: 'Assignee' },
    { step: 'REVIEW', desc: 'Status Check' },
    { step: 'COMPLETE', desc: 'Mark Done' }
  ],
  'KANBAN': [
    { step: 'BOARD', desc: 'Column View' },
    { step: 'DRAG', desc: 'Drag & Drop' },
    { step: 'STATUS', desc: 'State Update' },
    { step: 'SYNC', desc: 'Real-time' },
    { step: 'REPORT', desc: 'Analytics' }
  ]
};

export function FeatureWorkflow() {
  const [activeModule, setActiveModule] = useState<'PROJECTS' | 'TASKS' | 'KANBAN'>('PROJECTS');

  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">Feature Workflows</span>
        <h2 className="type-title text-text-primary">Three modules. One seamless platform.</h2>
      </div>

      <div className="flex gap-4 border-b border-surface-border pb-4 mt-6">
        {modules.map((mod) => (
          <button
            key={mod}
            onClick={() => setActiveModule(mod as 'PROJECTS' | 'TASKS' | 'KANBAN')}
            className={`type-system px-4 py-2 rounded transition-all duration-300 relative ${
              activeModule === mod ? 'text-energy-emerald' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {mod}
            {activeModule === mod && (
              <motion.div 
                layoutId="module-underline" 
                className="absolute bottom-[-17px] left-0 right-0 h-0.5 bg-energy-emerald glow-2" 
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
                  <div className="w-20 h-20 rounded-full glass-focused border-energy-emerald flex items-center justify-center reality-bend-content group hover:glow-3 transition-shadow duration-300">
                    <span className="type-system text-text-primary">{item.step}</span>
                  </div>
                  <span className="type-system text-text-secondary text-center max-w-[100px]">{item.desc}</span>
                </div>
                {i < arr.length - 1 && (
                  <div className="hidden md:flex h-[1px] flex-1 bg-surface-border mx-4 relative overflow-hidden">
                    <motion.div 
                      className="absolute top-0 left-0 bottom-0 w-1/3 bg-energy-emerald/50 blur-[2px]"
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
