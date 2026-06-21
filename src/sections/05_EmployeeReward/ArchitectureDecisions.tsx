const decisions = [
  {
    title: 'FastAPI + Pydantic v2',
    desc: 'With multiple independent microservices communicating heavily, we needed blazing fast serialization and strict typing. FastAPI provided async native performance, while Pydantic v2 ensured rigorous payload validation before any business logic was hit.',
    color: 'var(--energy-violet)'
  },
  {
    title: 'Redis Event Pub/Sub',
    desc: 'Recognitions trigger notifications and analytics updates. Instead of synchronous API spaghetti, we decoupled this using Redis. The Recognition Service fires a fire-and-forget message, and the Notification/Analytics services consume it asynchronously.',
    color: 'var(--energy-cyan)'
  },
  {
    title: 'Optimistic Locking in Wallets',
    desc: 'Wallet transactions require strict financial integrity. To prevent double-spending in a distributed system, we implemented Optimistic Locking on the PostgreSQL ledger, failing fast on concurrent transaction collisions.',
    color: 'var(--energy-amber)'
  },
  {
    title: 'Kubernetes Microservices',
    desc: 'The Analytics Service scales differently than the Notification Service. Using Kubernetes allowed us to define resource limits, horizontal pod autoscaling, and isolated deployments for each distinct business function.',
    color: 'var(--energy-emerald)'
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
