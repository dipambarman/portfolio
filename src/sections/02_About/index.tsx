import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Code2, Database, Cloud, Layers, Terminal } from 'lucide-react';

/* ── Skill Categories ── */
const SKILL_GROUPS = [
  {
    label: 'Frontend',
    icon: Code2,
    color: 'var(--color-accent)',
    skills: ['React', 'React Native', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    label: 'Backend',
    icon: Terminal,
    color: 'var(--color-accent-alt)',
    skills: ['Node.js', 'Express', 'Laravel'],
  },
  {
    label: 'Data',
    icon: Database,
    color: 'var(--color-success)',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prisma'],
  },
  {
    label: 'Infra',
    icon: Cloud,
    color: 'var(--color-warning)',
    skills: ['Docker', 'AWS', 'CI/CD', 'RabbitMQ'],
  },
];

/* ── Animated Counter ── */
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const unsub = rounded.on('change', (v) => setDisplay(v));
    return unsub;
  }, [rounded]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate(count, target, { duration: 1.5, ease: 'easeOut' });
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [count, target]);

  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  );
}

/* ── Skill Group Card ── */
function SkillGroupCard({
  group,
  index,
}: {
  group: typeof SKILL_GROUPS[0];
  index: number;
}) {
  const Icon = group.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative p-4 md:p-5 rounded-2xl border border-surface-border bg-surface-base/50 hover:border-opacity-60 transition-all duration-300 min-w-[200px] md:min-w-0"
      style={{
        ['--group-color' as string]: group.color,
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, color-mix(in srgb, ${group.color} 8%, transparent) 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-2.5 mb-3">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: `color-mix(in srgb, ${group.color} 15%, transparent)` }}
          >
            <Icon size={14} style={{ color: group.color }} />
          </div>
          <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-text-tertiary">
            {group.label}
          </span>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5">
          {group.skills.map((skill) => (
            <span
              key={skill}
              className="px-2 py-1 rounded-md bg-surface-overlay/50 text-text-secondary font-mono text-[11px] tracking-wide hover:text-text-primary transition-colors duration-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Main Section ── */
export default function AboutSection() {
  return (
    <section id="about" className="relative w-full section-padding overflow-hidden">
      <div className="grid-container">

        {/* Section label */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="type-system text-accent mb-8 block"
        >
          01 — About
        </motion.span>

        {/* Headline — short, punchy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-14 max-w-3xl"
        >
          <h2 className="type-display text-text-primary">
            Full-stack engineer who bridges the gap between{' '}
            <span className="text-gradient-subtle">"it works"</span>{' '}
            and{' '}
            <span className="text-gradient">"it works beautifully."</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">

          {/* Skill groups — horizontal scroll on mobile, grid on desktop */}
          <div className="md:col-span-8 order-2 md:order-1">
            <div className="flex md:grid md:grid-cols-2 gap-3 overflow-x-auto md:overflow-visible pb-3 md:pb-0 snap-x snap-mandatory md:snap-none -mx-5 px-5 md:mx-0 md:px-0 scrollbar-hide">
              {SKILL_GROUPS.map((group, i) => (
                <div key={group.label} className="snap-start shrink-0 md:shrink w-[75vw] sm:w-[60vw] md:w-auto">
                  <SkillGroupCard group={group} index={i} />
                </div>
              ))}
            </div>
          </div>

          {/* Stats column */}
          <div className="md:col-span-4 order-1 md:order-2 flex flex-row md:flex-col gap-3">
            {/* Stat card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex-1 p-5 md:p-6 rounded-2xl border border-surface-border bg-surface-base/50 relative overflow-hidden group hover:border-accent/30 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(circle,_rgba(196,181,253,0.08)_0%,_transparent_70%)] pointer-events-none" />
              <div className="relative z-10">
                <div className="text-3xl md:text-4xl font-display font-bold text-accent">
                  <AnimatedCounter target={3} suffix="+" />
                </div>
                <div className="text-xs text-text-tertiary font-mono mt-1.5 tracking-wider uppercase">
                  Projects shipped
                </div>
              </div>
            </motion.div>

            {/* Stat card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex-1 p-5 md:p-6 rounded-2xl border border-surface-border bg-surface-base/50 relative overflow-hidden group hover:border-accent-alt/30 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(circle,_rgba(103,232,249,0.08)_0%,_transparent_70%)] pointer-events-none" />
              <div className="relative z-10 flex items-center gap-2">
                <Layers size={18} className="text-accent-alt" />
                <div>
                  <div className="text-lg md:text-xl font-display font-bold text-accent-alt">
                    Full Stack
                  </div>
                  <div className="text-xs text-text-tertiary font-mono tracking-wider uppercase">
                    End to end
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Philosophy card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="hidden md:flex flex-1 p-5 md:p-6 rounded-2xl border border-surface-border bg-surface-base/50 items-center"
            >
              <p className="text-text-tertiary text-sm italic leading-relaxed">
                "Clean code, scalable systems,<br />
                elegant solutions."
              </p>
            </motion.div>
          </div>
        </div>

        {/* CTA line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 md:mt-10 text-text-ghost text-xs font-mono tracking-wider"
        >
          Currently looking for teams that build things worth building →
        </motion.p>
      </div>
    </section>
  );
}
