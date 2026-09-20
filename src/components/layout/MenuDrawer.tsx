import { useNavStore } from '../../app/store/useNavStore';
import { motion, AnimatePresence } from 'framer-motion';

const MENU_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];

export function MenuDrawer() {
  const isMenuOpen = useNavStore((state) => state.isMenuOpen);
  const closeMenu = useNavStore((state) => state.closeMenu);

  const handleNavClick = (id: string) => {
    closeMenu();
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[40] bg-surface-void/95 backdrop-blur-2xl flex items-center justify-center"
        >
          <nav className="flex flex-col items-center gap-8">
            {MENU_ITEMS.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3, delay: index * 0.06 }}
                onClick={() => handleNavClick(item.id)}
                className="text-3xl md:text-5xl font-display font-bold text-text-secondary hover:text-text-primary transition-colors duration-200"
              >
                {item.label}
              </motion.button>
            ))}
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 flex items-center gap-4"
            >
              <a
                href="/Dipam_Barman_Resume_main.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl border border-surface-border text-text-secondary font-mono text-sm tracking-wider hover:border-accent/40 hover:text-accent transition-all duration-200"
              >
                Resume ↗
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=dipambarman3@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-accent text-text-inverse font-display font-semibold text-sm tracking-wide hover:bg-accent-bright transition-all duration-200"
              >
                Say hi
              </a>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
