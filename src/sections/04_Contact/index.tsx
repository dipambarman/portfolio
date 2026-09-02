import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, FileText, ArrowUpRight } from 'lucide-react';

// Simple SVG icons for brands (lucide-react dropped brand icons)
function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function LinkedinIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}


export default function ContactSection() {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      const url = `https://mail.google.com/mail/?view=cm&fs=1&to=dipambarman3@gmail.com&su=Hey%20Dipam&body=${encodeURIComponent(inputValue)}`;
      window.open(url, '_blank');
    }
  };

  const links = [
    {
      name: 'Email',
      value: 'dipambarman3@gmail.com',
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=dipambarman3@gmail.com',
      icon: Mail,
    },
    {
      name: 'Phone',
      value: '+91 7635847253',
      href: 'tel:+917635847253',
      icon: Phone,
    },
    {
      name: 'Resume',
      value: 'Download PDF',
      href: '/Dipam_Barman_Resume_main.pdf',
      icon: FileText,
    },
  ];

  const socials = [
    { name: 'GitHub', icon: GithubIcon, href: 'https://github.com/dipambarman' },
    { name: 'LinkedIn', icon: LinkedinIcon, href: 'https://www.linkedin.com/in/dipam-barman-a73601381' },
  ];

  return (
    <section id="contact" className="relative w-full section-padding overflow-hidden">
      <div className="grid-container">

        {/* Section label */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="type-system text-accent mb-8 block"
        >
          03 — Contact
        </motion.span>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* Left: Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <h2 className="type-display text-text-primary">
              Let's talk.
            </h2>
            <p className="text-text-secondary type-body max-w-md">
              Got a project idea? Need someone who actually cares about code quality?
              Or just want to argue about whether tabs or spaces is the right answer?
            </p>
            <p className="text-text-tertiary text-sm italic">
              (It's spaces. Fight me.)
            </p>

            {/* Quick message input */}
            <div className="mt-4 w-full max-w-md">
              <label className="text-text-tertiary font-mono text-xs tracking-wider uppercase mb-2 block">
                Quick message
              </label>
              <div className="flex items-center bg-surface-base border border-surface-border rounded-xl overflow-hidden hover:border-accent/30 transition-colors duration-200 focus-within:border-accent/50">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Say something nice (or hire me)..."
                  className="flex-1 bg-transparent border-none outline-none text-text-primary font-sans text-sm py-3.5 px-4 placeholder:text-text-ghost"
                />
                <button
                  onClick={() => {
                    if (inputValue.trim()) {
                      const url = `https://mail.google.com/mail/?view=cm&fs=1&to=dipambarman3@gmail.com&su=Hey%20Dipam&body=${encodeURIComponent(inputValue)}`;
                      window.open(url, '_blank');
                    }
                  }}
                  className="px-4 py-3.5 text-accent hover:text-accent-bright transition-colors"
                >
                  <ArrowUpRight size={18} />
                </button>
              </div>
              <p className="text-[10px] font-mono text-text-ghost mt-2 tracking-wider">
                PRESS ENTER OR CLICK TO SEND VIA EMAIL
              </p>
            </div>
          </motion.div>

          {/* Right: Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.name !== 'Phone' ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 rounded-xl border border-surface-border bg-surface-base/40 hover:border-accent/30 hover:bg-surface-elevated/60 transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg border border-surface-border bg-surface-base flex items-center justify-center group-hover:border-accent/30 transition-colors">
                    <Icon size={16} className="text-text-tertiary group-hover:text-accent transition-colors" />
                  </div>
                  <div className="flex-1">
                    <div className="font-mono text-[10px] tracking-widest text-text-tertiary uppercase">
                      {link.name}
                    </div>
                    <div className="text-text-primary text-sm font-medium mt-0.5">
                      {link.value}
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-text-ghost group-hover:text-accent transition-colors" />
                </a>
              );
            })}

            {/* Social links */}
            <div className="flex gap-3 mt-4">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-surface-border bg-surface-base/40 text-text-secondary hover:text-accent hover:border-accent/30 transition-all duration-200 font-mono text-xs tracking-wider"
                  >
                    <Icon size={14} />
                    {social.name}
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 pt-8 border-t border-surface-border flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-text-ghost font-mono text-xs">
            © {new Date().getFullYear()} Dipam Barman
          </p>
          <p className="text-text-ghost font-mono text-xs">
            Built with React, TypeScript, and questionable amounts of coffee.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
