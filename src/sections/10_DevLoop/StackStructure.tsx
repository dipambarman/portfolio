
const layers = [
  {
    id: 'frontend',
    name: 'Blade Templates & Alpine.js',
    desc: 'Server-rendered Blade views with Alpine.js for lightweight client-side interactivity. Styled with Tailwind CSS and enhanced with beautiful animations.',
    tags: ['Blade', 'Alpine.js', 'Tailwind'],
    color: 'var(--energy-emerald)'
  },
  {
    id: 'http',
    name: 'Laravel Controllers & Routes',
    desc: 'RESTful routing with thin controllers following Laravel conventions. Form Request classes handle all input validation before reaching business logic.',
    tags: ['Routes', 'Controllers', 'Form Requests'],
    color: 'var(--energy-violet)'
  },
  {
    id: 'service',
    name: 'Service Layer',
    desc: 'Dedicated service classes encapsulate complex business logic, keeping controllers thin and testable. Handles project management, task workflows, and team operations.',
    tags: ['Services', 'SOLID', 'Clean Code'],
    color: 'var(--energy-cyan)'
  },
  {
    id: 'auth',
    name: 'Authorization & Policies',
    desc: 'Laravel Authorization Policies provide granular, model-level access control. Role-based permissions ensure users can only interact with their own resources.',
    tags: ['Policies', 'RBAC', 'Breeze'],
    color: 'var(--energy-amber)'
  },
  {
    id: 'data',
    name: 'Eloquent ORM & MySQL',
    desc: 'Eloquent ORM manages complex relationships between Projects, Tasks, Teams, and Activities. MySQL 8.4 provides ACID-compliant persistence with normalized schema design.',
    tags: ['Eloquent', 'MySQL 8.4', 'Migrations'],
    color: 'var(--energy-rose)'
  }
];

export function StackStructure() {
  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">Architecture Layers</span>
        <h2 className="type-title text-text-primary">The Laravel Blueprint</h2>
      </div>

      <div className="flex flex-col gap-4 mt-6">
        {layers.map((layer) => (
          <div 
            key={layer.id} 
            className="group relative glass-ambient p-6 md:p-8 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center overflow-hidden transition-all duration-500 hover:glass-structural reality-bend"
          >
            {/* Hover Edge Light Effect */}
            <div 
              className="absolute inset-y-0 left-0 w-1 transition-all duration-300 group-hover:w-2" 
              style={{ backgroundColor: layer.color, boxShadow: `0 0 20px ${layer.color}` }}
            />
            
            <div className="flex flex-col gap-2 z-10 pl-4 reality-bend-content">
              <h3 className="type-heading text-text-primary group-hover:text-white transition-colors">{layer.name}</h3>
              <p className="type-body text-text-secondary max-w-xl">{layer.desc}</p>
            </div>

            <div className="flex gap-2 z-10 pl-4 md:pl-0 reality-bend-content flex-wrap justify-end">
              {layer.tags.map(tag => (
                <span 
                  key={tag} 
                  className="type-system px-3 py-1 rounded border border-surface-border bg-surface-base/50 whitespace-nowrap"
                  style={{ color: layer.color }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
