const decisions = [
  {
    title: 'Microservices over Monolith',
    desc: 'By breaking the platform into 5 independent services (Auth, Theme, Booking, Payment, Notification), the application can scale specifically where needed (e.g., handling high-throughput bookings without affecting the theme catalog). It also limits the blast radius of any service failure.',
    color: 'var(--color-warning)'
  },
  {
    title: 'RabbitMQ Event Bus',
    desc: 'Instead of synchronous API calls for notifications which could delay the checkout process, the Booking and Payment services simply publish events to a RabbitMQ exchange. The Notification service consumes these asynchronously, ensuring snappy UI responses for the user.',
    color: 'var(--color-warning)'
  },
  {
    title: 'API Gateway Pattern',
    desc: 'A centralized Express proxy handles all incoming requests on port 5000. It manages CORS, enforces global rate limiting (100 requests per 15 minutes), and routes traffic to the internal microservices, hiding backend complexity from the React frontend.',
    color: 'var(--color-warning)'
  },
  {
    title: 'Strict JWT Storage',
    desc: 'Instead of storing JWTs in localStorage where they are vulnerable to XSS attacks, the Auth service delivers tokens via HttpOnly, SameSite=Strict cookies. This drastically reduces the attack surface for session hijacking.',
    color: 'var(--color-warning)'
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
