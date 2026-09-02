import { motion, type Variants } from 'framer-motion';

const SKILLS = [
  'TypeScript', 'React', 'React Native', 'Next.js', 'Node.js',
  'Express', 'PostgreSQL', 'MySQL', 'MongoDB', 'Prisma',
  'Redis', 'RabbitMQ', 'Socket.IO', 'Laravel', 'Docker',
  'AWS', 'CI/CD', 'Git', 'Tailwind CSS', 'System Design'
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.05, ease: 'easeOut' as const }
  })
};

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

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* Left: Bio (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 flex flex-col gap-6"
          >
            <h2 className="type-display text-text-primary">
              I don't just write code.{' '}
              <span className="text-gradient-subtle">I architect experiences.</span>
            </h2>

            <div className="flex flex-col gap-4 text-text-secondary type-body">
              <p>
                I'm a full-stack engineer who genuinely cares about the gap between 
                "it works" and "it works <em className="text-accent not-italic font-medium">beautifully</em>." 
                I've built everything from real-time canteen ordering systems to enterprise 
                reward platforms — and I obsess over making complex systems feel simple.
              </p>
              <p>
                My sweet spot? Taking a messy, tangled problem and turning it into 
                something clean, scalable, and honestly kind of elegant. I think in 
                components, I dream in state machines, and I ship things that people 
                actually want to use.
              </p>
              <p className="text-text-tertiary text-sm italic">
                Currently looking for teams that build things worth building.
              </p>
            </div>
          </motion.div>

          {/* Right: Tech stack (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <h3 className="type-system text-text-tertiary mb-6">Things I work with</h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill, i) => (
                <motion.span
                  key={skill}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="px-3 py-1.5 rounded-lg border border-surface-border bg-surface-base/80 text-text-secondary font-mono text-xs tracking-wide hover:border-accent/30 hover:text-accent transition-colors duration-200"
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            {/* Quick stats */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-surface-border bg-surface-base/40">
                <div className="text-2xl font-display font-bold text-accent">3+</div>
                <div className="text-xs text-text-tertiary font-mono mt-1">Projects shipped</div>
              </div>
              <div className="p-4 rounded-xl border border-surface-border bg-surface-base/40">
                <div className="text-2xl font-display font-bold text-accent-alt">Full Stack</div>
                <div className="text-xs text-text-tertiary font-mono mt-1">End to end</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
