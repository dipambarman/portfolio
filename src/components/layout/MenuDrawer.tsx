import { useNavStore } from '../../app/store/useNavStore';
import { motion, AnimatePresence } from 'framer-motion';

const MENU_ITEMS = [
  { id: 'hero', label: 'origin.exe' },
  { id: 'identity', label: 'identity.sys' },
  { id: 'engineering-core', label: 'core_engine.sh' },
  { id: 'smart-canteen', label: 'smart_canteen.bin' },
  { id: 'employee-reward', label: 'employee_rewards.app' },
  { id: 'devloop', label: 'devloop.app' },
  { id: 'event-management', label: 'flashback.log' },
  { id: 'connected-ecosystem', label: 'ecosystem.dll' },
  { id: 'command-center', label: 'command_center.bat' },
];

export function MenuDrawer() {
  const isMenuOpen = useNavStore((state) => state.isMenuOpen);
  const closeMenu = useNavStore((state) => state.closeMenu);

  const handleNavClick = (id: string) => {
    closeMenu();
    // Use native smooth scrolling to snap to the target section
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100); // slight delay to allow menu to start closing
  };

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: '-100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[40] bg-surface-void/95 backdrop-blur-xl flex items-center justify-center pointer-events-auto"
        >
          {/* CRT scanline effect */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-50 opacity-20" />

          <div className="flex flex-col items-start gap-4 md:gap-6 w-full max-w-4xl px-8 md:px-12 border-l border-surface-border py-12 relative">
            
            {/* Blinking Cursor Prefix */}
            <div className="absolute -left-[5px] top-12 w-2 h-6 bg-energy-cyan animate-pulse" />

            <div className="mb-6">
              <span className="font-mono text-sm text-energy-cyan tracking-widest">root@portfolio:~# ls -la ./sections</span>
            </div>

            {MENU_ITEMS.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                onClick={() => handleNavClick(item.id)}
                className="group flex items-center justify-start relative text-left w-full"
                data-cursor="pointer"
              >
                <span className="text-lg md:text-2xl lg:text-3xl font-mono text-text-secondary group-hover:text-energy-cyan transition-colors duration-300">
                  <span className="opacity-50 mr-4 group-hover:opacity-100">0{index}</span>
                  {item.label}
                  <span className="inline-block w-3 md:w-4 h-5 md:h-7 bg-energy-cyan ml-2 opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300 translate-y-1" />
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
