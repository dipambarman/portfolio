const layers = [
  {
    id: 'frontend',
    name: 'Frontend Application',
    desc: 'Built on Next.js 15 (App Router) using TypeScript. State managed by Redux and React Query, styled with Tailwind CSS and Shadcn UI.',
    tags: ['Next.js 15', 'TypeScript', 'Tailwind'],
    color: 'var(--energy-cyan)'
  },
  {
    id: 'backend',
    name: 'FastAPI Microservices',
    desc: '7 distinct microservices written in Python using FastAPI. Pydantic v2 handles strict request/response data validation.',
    tags: ['FastAPI', 'Python', 'Pydantic'],
    color: 'var(--energy-violet)'
  },
  {
    id: 'auth',
    name: 'Identity & Access',
    desc: 'OAuth2 and OpenID Connect (OIDC) implementation ensuring secure SSO integration with corporate identity providers.',
    tags: ['OAuth2', 'OIDC', 'JWT'],
    color: 'var(--energy-amber)'
  },
  {
    id: 'data',
    name: 'Data & Event Bus',
    desc: 'PostgreSQL provides ACID compliance for financial ledgers, mapped via Prisma. Redis acts as a high-speed pub/sub event bus.',
    tags: ['PostgreSQL', 'Redis', 'Prisma'],
    color: 'var(--energy-rose)'
  },
  {
    id: 'infra',
    name: 'Infrastructure',
    desc: 'Fully containerized deployment using Docker. Orchestrated by Kubernetes and deployed via GitHub Actions CI/CD pipelines.',
    tags: ['Kubernetes', 'Docker', 'CI/CD'],
    color: 'var(--energy-emerald)'
  }
];

export function StackStructure() {
  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">Architecture Layers</span>
        <h2 className="type-title text-text-primary">Enterprise Tech Stack</h2>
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
