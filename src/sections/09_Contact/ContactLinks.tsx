import { motion } from 'framer-motion';
import { Mail, Phone, FileText } from 'lucide-react';

export function ContactLinks() {
  const links = [
    {
      name: 'Email',
      value: 'dipambarman3@gmail.com',
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=dipambarman3@gmail.com',
      icon: Mail,
      color: 'hover:text-energy-cyan hover:border-energy-cyan',
      bgHover: 'group-hover:bg-energy-cyan/10'
    },
    {
      name: 'Phone',
      value: '+91 7635847253',
      href: 'tel:+917635847253',
      icon: Phone,
      color: 'hover:text-energy-emerald hover:border-energy-emerald',
      bgHover: 'group-hover:bg-energy-emerald/10'
    },
    {
      name: 'Resume',
      value: 'View Document',
      href: '/Dipam_Barman_Resume (1).pdf',
      icon: FileText,
      color: 'hover:text-energy-violet hover:border-energy-violet',
      bgHover: 'group-hover:bg-energy-violet/10'
    }
  ];

  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full justify-center items-center mt-4 md:mt-8">
      {links.map((link, i) => {
        const Icon = link.icon;
        return (
          <motion.a
            key={link.name}
            href={link.href}
            target={link.name !== 'Phone' ? '_blank' : '_self'}
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
            className={`group relative flex flex-col items-center justify-center p-5 md:p-8 w-full md:w-64 rounded-2xl border border-surface-border bg-surface-elevated/30 backdrop-blur-md overflow-hidden transition-all duration-300 ${link.color}`}
          >
            <div className={`absolute inset-0 transition-colors duration-300 opacity-0 group-hover:opacity-100 ${link.bgHover}`} />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-3 md:gap-4 md:flex-col">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-surface-border flex items-center justify-center bg-surface-base group-hover:scale-110 transition-transform duration-300">
                <Icon size={18} className="text-text-secondary group-hover:text-current transition-colors" />
              </div>
              
              <div className="text-center md:text-center">
                <h3 className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-text-tertiary mb-1">
                  {link.name}
                </h3>
                <p className="font-sans text-sm font-medium text-text-primary">
                  {link.value}
                </p>
              </div>
            </div>
          </motion.a>
        );
      })}
    </div>
  );
}
