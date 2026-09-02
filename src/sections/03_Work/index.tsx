import { motion } from 'framer-motion';
import { useProjectStore } from '../../app/store/useProjectStore';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accent: string;
  accentBorder: string;
  accentBg: string;
  span?: string; // grid span classes
  hasModal: boolean;
  link?: string;
}

const PROJECTS: Project[] = [
  {
    id: 'smart-canteen',
    title: 'Smart Canteen',
    subtitle: 'Full-Stack Ecosystem',
    description: 'Distributed order orchestration system that cut queue times by 85%. Real-time updates, vendor load-balancing, and peak-load prediction.',
    tags: ['React Native', 'Node.js', 'PostgreSQL', 'Socket.IO', 'Razorpay'],
    accent: 'text-accent-alt',
    accentBorder: 'hover:border-accent-alt/40',
    accentBg: 'group-hover:bg-accent-alt/5',
    span: 'md:col-span-2',
    hasModal: true,
  },
  {
    id: 'employee-reward',
    title: 'Employee Rewards',
    subtitle: 'Enterprise Platform',
    description: 'Event-driven microservices platform for peer recognition, digital wallet settlements, and engagement analytics.',
    tags: ['React', 'Microservices', 'Redis', 'JWT'],
    accent: 'text-accent',
    accentBorder: 'hover:border-accent/40',
    accentBg: 'group-hover:bg-accent/5',
    hasModal: true,
  },
  {
    id: 'event-management',
    title: 'EventPulse Enterprise',
    subtitle: 'Enterprise Platform',
    description: 'Scalable, microservices-driven event management and booking platform. Features dynamic pricing, secure payments, and event-driven notifications.',
    tags: ['React 18', 'Node.js', 'MySQL', 'Docker', 'RabbitMQ'],
    accent: 'text-warning',
    accentBorder: 'hover:border-warning/40',
    accentBg: 'group-hover:bg-warning/5',
    span: 'md:col-span-2',
    hasModal: true,
    link: 'https://github.com/dipambarman/EventPulse-Enterprise',
  },
  {
    id: 'devloop',
    title: 'DevLoop',
    subtitle: 'Dev Collaboration',
    description: 'Modern developer collaboration platform with Kanban boards, task tracking, and real-time team workflows.',
    tags: ['Laravel 12', 'Blade', 'Alpine.js', 'MySQL 8.4'],
    accent: 'text-success',
    accentBorder: 'hover:border-success/40',
    accentBg: 'group-hover:bg-success/5',
    hasModal: true,
    link: 'https://github.com/dipambarman/devloop',
  },
];

export default function WorkSection() {
  const setActiveProject = useProjectStore((state) => state.setActiveProject);

  return (
    <section id="work" className="relative w-full section-padding overflow-hidden">
      <div className="grid-container">

        {/* Section label */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="type-system text-accent mb-4 block"
        >
          02 — Work
        </motion.span>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="type-display text-text-primary">
            Things I've built.{' '}
            <span className="text-text-tertiary">No fluff, just work.</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative ${project.span || ''}`}
            >
              <button
                onClick={() => project.hasModal ? setActiveProject(project.id) : undefined}
                className={`w-full text-left p-6 md:p-8 rounded-2xl border border-surface-border bg-surface-base/40 card-hover ${project.accentBorder} relative overflow-hidden`}
                disabled={!project.hasModal}
              >
                {/* Hover background tint */}
                <div className={`absolute inset-0 transition-colors duration-300 ${project.accentBg} rounded-2xl`} />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="font-mono text-[10px] tracking-widest text-text-tertiary uppercase">
                        {project.subtitle}
                      </span>
                      <h3 className={`text-xl md:text-2xl font-display font-bold text-text-primary mt-1 group-hover:${project.accent.replace('text-', 'text-')} transition-colors`}>
                        {project.title}
                      </h3>
                    </div>
                    {project.hasModal ? (
                      <ArrowUpRight
                        size={20}
                        className="text-text-ghost group-hover:text-text-secondary transition-colors mt-1"
                      />
                    ) : project.link ? (
                      <ExternalLink size={18} className="text-text-ghost" />
                    ) : null}
                  </div>

                  {/* Description */}
                  <p className="text-text-secondary text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-surface-overlay/60 text-text-tertiary font-mono text-[10px] tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
