import { useScrollStore } from '../../app/store/useScrollStore';
import { useNavStore } from '../../app/store/useNavStore';
import { motion, AnimatePresence } from 'framer-motion';

const SECTION_LABELS: Record<string, string> = {
  'hero': '// origin',
  'identity': '// identity',
  'engineering-core': '// the core',
  'smart-canteen': '// smart canteen',
  'employee-reward': '// rewards',
  'devloop': '// devloop',
  'event-management': '// flashback',
  'connected-ecosystem': '// ecosystem',
  'command-center': '// command',
  'contact': '// connect',
};

export function Navigation() {
  const progress = useScrollStore((state) => state.progress);
  const activeSection = useScrollStore((state) => state.activeSection);
  const toggleMenu = useNavStore((state) => state.toggleMenu);
  const isMenuOpen = useNavStore((state) => state.isMenuOpen);

  const activeLabel = SECTION_LABELS[activeSection] || '// system';

  return (
    <>
      {/* Top Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[2px] z-[60] bg-surface-base">
        <div 
          className="h-full bg-energy-cyan transition-all duration-100 ease-linear"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Sticky Header */}
      <header className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 flex items-center justify-between pointer-events-none">
        
        {/* Dynamic Section Indicator */}
        <div className="pointer-events-auto mix-blend-difference overflow-hidden relative h-6 w-48 flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLabel}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
              className="absolute left-0 text-text-primary font-mono text-xs md:text-sm uppercase tracking-[0.2em] whitespace-nowrap"
            >
              {activeLabel}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Menu Toggle */}
        <button
          onClick={toggleMenu}
          className="pointer-events-auto group flex items-center gap-3 mix-blend-difference"
          data-cursor="pointer"
        >
          <span className="text-text-primary font-mono text-xs md:text-sm uppercase tracking-widest hidden md:block">
            {isMenuOpen ? 'Close' : 'Menu'}
          </span>
          <div className="w-8 h-8 rounded-full border border-surface-border flex items-center justify-center group-hover:border-energy-cyan transition-colors">
            <div className="w-3 h-3 bg-text-primary rounded-full group-hover:bg-energy-cyan transition-colors" />
          </div>
        </button>

      </header>
    </>
  );
}
