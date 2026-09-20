import { useEffect, useState } from 'react';
import { useNavStore } from '../../app/store/useNavStore';
import { motion } from 'framer-motion';

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];

export function Navigation() {
  const toggleMenu = useNavStore((state) => state.toggleMenu);
  const isMenuOpen = useNavStore((state) => state.isMenuOpen);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Determine active section
      const sections = SECTIONS.map(s => ({
        id: s.id,
        el: document.getElementById(s.id),
      }));
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i].el;
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 3) {
            setActiveSection(sections[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-surface-void/80 backdrop-blur-xl border-b border-surface-border/50' 
          : 'bg-transparent'
      }`}
    >
      <div className="grid-container flex items-center justify-between h-16">
        
        {/* Logo */}
        <a 
          href="#hero"
          className="font-display font-bold text-text-primary text-lg tracking-tight hover:text-accent transition-colors"
        >
          DB<span className="text-accent">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`relative font-sans text-sm tracking-wide transition-colors duration-200 ${
                activeSection === section.id 
                  ? 'text-text-primary' 
                  : 'text-text-tertiary hover:text-text-secondary'
              }`}
            >
              {section.label}
              {activeSection === section.id && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] bg-accent rounded-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col items-center justify-center w-8 h-8 gap-1.5"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={isMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
            className="w-5 h-[1.5px] bg-text-primary block"
          />
          <motion.span
            animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-5 h-[1.5px] bg-text-primary block"
          />
          <motion.span
            animate={isMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
            className="w-5 h-[1.5px] bg-text-primary block"
          />
        </button>

        {/* Resume CTA (desktop only) */}
        <a
          href="/Dipam_Barman_Resume_main.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg border border-surface-border text-text-secondary text-xs font-mono tracking-wider hover:border-accent/40 hover:text-accent transition-all duration-200"
        >
          Resume ↗
        </a>
      </div>
    </header>
  );
}
