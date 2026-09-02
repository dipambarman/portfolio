const layers = [
  {
    id: 'gateway',
    name: 'API Gateway',
    desc: 'Centralized HTTP Proxy managing CORS, Helmet security headers, and Global Rate Limiting (100 req/15m) to protect microservices from brute-force attacks.',
    tags: ['Express', 'Rate-Limiter', 'Proxy'],
    color: 'var(--color-warning)'
  },
  {
    id: 'services',
    name: 'Microservices (Node.js)',
    desc: '5 distinct Node.js microservices (Auth, Theme, Booking, Payment, Notification) handling modular business logic to allow independent scaling and limit blast radius.',
    tags: ['Node.js', 'Express', 'Microservices'],
    color: 'var(--color-warning)'
  },
  {
    id: 'auth',
    name: 'Security & Auth',
    desc: 'Strict Role-Based Access Control separates Client and Admin privileges. JWT tokens are delivered via HttpOnly, SameSite cookies to protect against XSS theft.',
    tags: ['JWT', 'HttpOnly', 'RBAC'],
    color: 'var(--color-warning)'
  },
  {
    id: 'broker',
    name: 'RabbitMQ Message Broker',
    desc: 'Event-driven architecture using RabbitMQ for asynchronous communication. Booking and Payment services publish events consumed by the Notification service.',
    tags: ['RabbitMQ', 'Event Bus', 'Async'],
    color: 'var(--color-warning)'
  },
  {
    id: 'data',
    name: 'MySQL Database',
    desc: 'Highly normalized (3NF) MySQL schema handling users, themes, bookings, add-ons, payments, and audit logs. Includes automated migrations and seeding via Docker.',
    tags: ['MySQL 8.0', 'Normalization', 'Docker'],
    color: 'var(--color-warning)'
  }
];

export function StackStructure() {
  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">Architecture Layers</span>
        <h2 className="type-title text-text-primary">Microservices Blueprint</h2>
      </div>

      <div className="flex flex-col gap-4 mt-6">
        {layers.map((layer) => (
          <div 
            key={layer.id} 
            className="group relative glass-ambient p-6 md:p-8 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center overflow-hidden transition-all duration-500 hover:glass-structural reality-bend"
          >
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
                  className="type-system px-3 py-1 rounded border border-surface-border bg-surface-base/50 whitespace-nowrap text-warning"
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
