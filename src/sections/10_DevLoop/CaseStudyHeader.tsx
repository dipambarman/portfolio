
export function CaseStudyHeader() {
  return (
    <div className="flex flex-col gap-8 pt-32 pb-16">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <span className="type-system text-energy-emerald bg-energy-emerald/10 px-3 py-1 rounded-full border border-energy-emerald/20">
            CASE STUDY // 03
          </span>
        </div>
        <h1 className="type-display text-text-primary leading-[1.1]">
          DevLoop <span className="text-gradient-emerald reality-bend-content">Platform</span>
        </h1>
        <p className="type-body text-text-secondary max-w-2xl text-lg mt-2">
          A modern developer collaboration platform designed to streamline project management, task tracking, documentation, and team collaboration. Inspired by GitHub, Linear, Jira, and Notion — built with clean architecture and production-ready Laravel engineering practices.
        </p>
      </div>

      <div className="flex gap-3 flex-wrap mt-4">
        {['Laravel 12', 'PHP 8.3', 'Blade', 'Tailwind CSS', 'Alpine.js', 'MySQL 8.4'].map(tag => (
          <span key={tag} className="type-system text-text-tertiary px-3 py-1 rounded-md border border-surface-border glass-ambient reality-bend transition-transform hover:scale-105">
            {tag}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-12 border-t border-surface-border">
        <div className="flex flex-col gap-2 reality-bend">
          <span className="type-display text-text-primary reality-bend-content">MVC</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Architecture</span>
        </div>
        <div className="flex flex-col gap-2 reality-bend">
          <span className="type-display text-text-primary reality-bend-content">Blade</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Server Rendered</span>
        </div>
        <div className="flex flex-col gap-2 reality-bend">
          <span className="type-display text-text-primary reality-bend-content">Live</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Real-time Updates</span>
        </div>
        <div className="flex flex-col gap-2 reality-bend">
          <span className="type-display text-energy-emerald reality-bend-content text-glow">RBAC</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Authorization</span>
        </div>
      </div>
    </div>
  );
}
