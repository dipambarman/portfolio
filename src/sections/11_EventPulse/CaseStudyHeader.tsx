export function CaseStudyHeader() {
  return (
    <div className="flex flex-col gap-8 pt-32 pb-16">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <span className="type-system text-warning bg-warning/10 px-3 py-1 rounded-full border border-warning/20">
            CASE STUDY // 04
          </span>
        </div>
        <h1 className="type-display text-text-primary leading-[1.1]">
          EventPulse <span className="text-warning reality-bend-content">Enterprise</span>
        </h1>
        <p className="type-body text-text-secondary max-w-2xl text-lg mt-2">
          A scalable, microservices-driven event management and booking platform. It provides end-to-end functionality for users to browse themed event setups, calculate dynamic pricing, reserve event dates, and make secure online payments.
        </p>
      </div>

      <div className="flex gap-3 flex-wrap mt-4">
        {['React 18', 'Node.js', 'MySQL', 'Docker', 'RabbitMQ', 'Razorpay'].map(tag => (
          <span key={tag} className="type-system text-text-tertiary px-3 py-1 rounded-md border border-surface-border glass-ambient reality-bend transition-transform hover:scale-105">
            {tag}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-12 border-t border-surface-border">
        <div className="flex flex-col gap-2 reality-bend">
          <span className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-text-primary reality-bend-content break-words">Microservices</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Architecture</span>
        </div>
        <div className="flex flex-col gap-2 reality-bend">
          <span className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-text-primary reality-bend-content break-words">RabbitMQ</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Event Bus</span>
        </div>
        <div className="flex flex-col gap-2 reality-bend">
          <span className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-text-primary reality-bend-content break-words">Docker</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Orchestration</span>
        </div>
        <div className="flex flex-col gap-2 reality-bend">
          <span className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-warning reality-bend-content text-glow break-words">Razorpay</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Payments</span>
        </div>
      </div>
    </div>
  );
}
