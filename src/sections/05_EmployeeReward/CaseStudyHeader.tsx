export function CaseStudyHeader() {
  return (
    <div className="flex flex-col gap-8 pt-32 pb-16">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <span className="type-system text-energy-violet bg-energy-violet/10 px-3 py-1 rounded-full border border-energy-violet/20">
            CASE STUDY // 02
          </span>
        </div>
        <h1 className="type-display text-text-primary leading-[1.1]">
          Employee Rewards <span className="text-gradient-violet reality-bend-content">and Recognitions</span>
        </h1>
        <p className="type-body text-text-secondary max-w-2xl text-lg mt-2">
          A cloud-based microservices architecture designed to improve organizational engagement. Enabling peer-to-peer recognition, digital wallet management, and organizational analytics via a scalable event-driven backend.
        </p>
      </div>

      <div className="flex gap-3 flex-wrap mt-4">
        {['Next.js 15', 'FastAPI', 'Redis', 'Kubernetes', 'PostgreSQL'].map(tag => (
          <span key={tag} className="type-system text-text-tertiary px-3 py-1 rounded-md border border-surface-border glass-ambient reality-bend transition-transform hover:scale-105">
            {tag}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-12 border-t border-surface-border">
        <div className="flex flex-col gap-2 reality-bend">
          <span className="type-display text-text-primary reality-bend-content">OIDC</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">OAuth2 Security</span>
        </div>
        <div className="flex flex-col gap-2 reality-bend">
          <span className="type-display text-text-primary reality-bend-content">PUB/SUB</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Redis Events</span>
        </div>
        <div className="flex flex-col gap-2 reality-bend">
          <span className="type-display text-text-primary reality-bend-content">7</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Microservices</span>
        </div>
        <div className="flex flex-col gap-2 reality-bend">
          <span className="type-display text-energy-violet reality-bend-content text-glow">Lock</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Ledger Integrity</span>
        </div>
      </div>
    </div>
  );
}
