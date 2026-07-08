import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useProjectStore } from '../../app/store/useProjectStore';

// Case Study Components for Smart Canteen
import { CaseStudyHeader } from '../../sections/04_SmartCanteen/CaseStudyHeader';
import { SystemMap2D } from '../../sections/04_SmartCanteen/SystemMap2D';
import { StackStructure } from '../../sections/04_SmartCanteen/StackStructure';
import { RoleWorkflow } from '../../sections/04_SmartCanteen/RoleWorkflow';
import { OrderLifecycle } from '../../sections/04_SmartCanteen/OrderLifecycle';
import { DatabaseSchema } from '../../sections/04_SmartCanteen/DatabaseSchema';
import { ArchitectureDecisions } from '../../sections/04_SmartCanteen/ArchitectureDecisions';
import { CaseStudyFooter } from '../../sections/04_SmartCanteen/CaseStudyFooter';

// Case Study Components for Employee Rewards
import { CaseStudyHeader as RewardHeader } from '../../sections/05_EmployeeReward/CaseStudyHeader';
import { SystemMap2D as RewardSystemMap } from '../../sections/05_EmployeeReward/SystemMap2D';
import { StackStructure as RewardStack } from '../../sections/05_EmployeeReward/StackStructure';
import { RoleWorkflow as RewardWorkflow } from '../../sections/05_EmployeeReward/RoleWorkflow';
import { SystemWorkflow as RewardLifecycle } from '../../sections/05_EmployeeReward/SystemWorkflow';
import { ArchitectureDecisions as RewardDecisions } from '../../sections/05_EmployeeReward/ArchitectureDecisions';
import { CaseStudyFooter as RewardFooter } from '../../sections/05_EmployeeReward/CaseStudyFooter';

// Case Study Components for DevLoop
import { CaseStudyHeader as DevLoopHeader } from '../../sections/10_DevLoop/CaseStudyHeader';
import { SystemMap2D as DevLoopSystemMap } from '../../sections/10_DevLoop/SystemMap2D';
import { StackStructure as DevLoopStack } from '../../sections/10_DevLoop/StackStructure';
import { FeatureWorkflow as DevLoopWorkflow } from '../../sections/10_DevLoop/FeatureWorkflow';
import { SystemWorkflow as DevLoopLifecycle } from '../../sections/10_DevLoop/SystemWorkflow';
import { ArchitectureDecisions as DevLoopDecisions } from '../../sections/10_DevLoop/ArchitectureDecisions';
import { CaseStudyFooter as DevLoopFooter } from '../../sections/10_DevLoop/CaseStudyFooter';

import { X } from 'lucide-react';

export function ProjectModal() {
  const { activeProject, setActiveProject } = useProjectStore();

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [activeProject]);

  return (
    <AnimatePresence>
      {activeProject && (
        <motion.div 
          className="fixed inset-0 z-[100] flex justify-center overflow-y-auto overflow-x-hidden bg-surface-void/80 backdrop-blur-3xl"
          initial={{ opacity: 0, y: '100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          {/* Ambient Lighting Overlay */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,_rgba(0,229,255,0.05)_0%,_transparent_70%)]" />
          
          {/* Close Button - Sticky */}
          <motion.button 
            className="fixed top-8 right-8 z-[110] w-12 h-12 rounded-full glass-focused border-energy-rose text-text-primary flex items-center justify-center reality-bend-extreme group hover:glow-4 transition-all duration-300"
            onClick={() => setActiveProject(null)}
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, type: 'spring' }}
          >
            <div className="absolute inset-0 rounded-full border border-energy-rose/50 animate-ping opacity-0 group-hover:opacity-100 transition-opacity" />
            <X size={24} className="group-hover:text-energy-rose transition-colors" />
          </motion.button>

          <div className="relative w-full max-w-5xl px-6 md:px-12 py-24 pb-32 flex flex-col z-10">
            {activeProject === 'smart-canteen' && (
              <>
                <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}><CaseStudyHeader /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><SystemMap2D /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><StackStructure /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><RoleWorkflow /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><OrderLifecycle /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><DatabaseSchema /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><ArchitectureDecisions /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><CaseStudyFooter /></motion.div>
              </>
            )}

            {activeProject === 'employee-reward' && (
              <>
                <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}><RewardHeader /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><RewardSystemMap /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><RewardStack /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><RewardWorkflow /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><RewardLifecycle /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><RewardDecisions /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><RewardFooter /></motion.div>
              </>
            )}

            {activeProject === 'devloop' && (
              <>
                <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}><DevLoopHeader /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><DevLoopSystemMap /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><DevLoopStack /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><DevLoopWorkflow /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><DevLoopLifecycle /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><DevLoopDecisions /></motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}><DevLoopFooter /></motion.div>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
