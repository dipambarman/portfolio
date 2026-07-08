
const decisions = [
  {
    title: 'Blade over SPA Frameworks',
    desc: 'DevLoop is a productivity tool, not a real-time dashboard. Server-rendered Blade provides instant page loads, native SEO, and eliminates the complexity of managing separate frontend state. The result is a simpler, faster, and more maintainable codebase.',
    color: 'var(--energy-emerald)'
  },
  {
    title: 'Service Layer Pattern',
    desc: 'Rather than fat controllers or raw Eloquent in views, all business logic lives in dedicated Service classes. This creates thin controllers focused purely on HTTP concerns, while services remain framework-agnostic and testable in isolation.',
    color: 'var(--energy-violet)'
  },
  {
    title: 'Authorization Policies over Middleware',
    desc: 'Middleware-based auth checks are coarse-grained. Laravel Policies provide model-level authorization — checking ownership, team membership, and role permissions at the resource level. This ensures security is enforced at every access point, not just routes.',
    color: 'var(--energy-amber)'
  },
  {
    title: 'Alpine.js over React / Vue',
    desc: 'For interactive elements like Kanban boards and dropdowns, Alpine.js adds just enough JavaScript directly in Blade templates. No build step, no virtual DOM, no state management library — just lightweight, declarative interactivity where it is needed.',
    color: 'var(--energy-cyan)'
  }
];

export function ArchitectureDecisions() {
  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">Engineering Trade-offs</span>
        <h2 className="type-title text-text-primary">Why this. Not that.</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        {decisions.map((decision) => (
          <div 
            key={decision.title} 
            className="glass-ambient p-8 rounded-xl flex flex-col gap-4 reality-bend hover:glass-structural group transition-all duration-300 relative overflow-hidden"
          >
            {/* Top border highlight */}
            <div 
              className="absolute top-0 left-0 right-0 h-1 transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100"
              style={{ backgroundColor: decision.color, boxShadow: `0 0 10px ${decision.color}` }}
            />
            
            <h3 className="type-heading text-text-primary reality-bend-content">{decision.title}</h3>
            <p className="type-body text-text-secondary reality-bend-content">{decision.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
