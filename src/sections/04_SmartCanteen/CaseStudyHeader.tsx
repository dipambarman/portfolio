
export function CaseStudyHeader() {
  return (
    <div className="flex flex-col gap-8 pt-32 pb-16">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <span className="type-system text-energy-cyan bg-energy-cyan/10 px-3 py-1 rounded-full border border-energy-cyan/20">
            CASE STUDY // 01
          </span>
        </div>
        <h1 className="type-display text-text-primary leading-[1.1]">
          Smart Canteen <span className="text-gradient reality-bend-content">Ecosystem</span>
        </h1>
        <p className="type-body text-text-secondary max-w-2xl text-lg mt-2">
          A full-stack digital platform developed to automate and modernize university canteen operations. Eliminating manual ordering, reducing wait times, enabling cashless payments, and providing real-time order tracking.
        </p>
      </div>

      <div className="flex gap-3 flex-wrap mt-4">
        {['React Native', 'Node.js', 'Socket.IO', 'PostgreSQL', 'Prisma', 'Razorpay'].map(tag => (
          <span key={tag} className="type-system text-text-tertiary px-3 py-1 rounded-md border border-surface-border glass-ambient reality-bend transition-transform hover:scale-105">
            {tag}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-12 border-t border-surface-border">
        <div className="flex flex-col gap-2 reality-bend">
          <span className="type-display text-text-primary reality-bend-content">3</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">User Roles</span>
        </div>
        <div className="flex flex-col gap-2 reality-bend">
          <span className="type-display text-text-primary reality-bend-content">WSS</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Real-time Sockets</span>
        </div>
        <div className="flex flex-col gap-2 reality-bend">
          <span className="type-display text-text-primary reality-bend-content">JWT</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Role-Based Auth</span>
        </div>
        <div className="flex flex-col gap-2 reality-bend">
          <span className="type-display text-energy-cyan reality-bend-content text-glow">Pass</span>
          <span className="type-system text-text-secondary uppercase tracking-widest">Smart Memberships</span>
        </div>
      </div>
    </div>
  );
}
