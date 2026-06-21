
const decisions = [
  {
    title: 'Socket.IO over HTTP Polling',
    desc: 'Canteen lines move fast. We needed sub-second state synchronization for order statuses. Instead of hammering the server with HTTP polling, we implemented a persistent bidirectional WebSocket connection to push order updates instantly.',
    color: 'var(--energy-cyan)'
  },
  {
    title: 'Prisma + PostgreSQL',
    desc: 'With multiple relational entities (Users, Menus, Wallets, Transactions, Memberships), NoSQL was insufficient. PostgreSQL provides ACID guarantees, while Prisma ORM ensures strict type safety and catches schema mismatches at compile time.',
    color: 'var(--energy-violet)'
  },
  {
    title: 'Centralized Node.js API',
    desc: 'Instead of direct client-to-database connections (like Firebase), we built a centralized Express.js gateway. This allowed us to cleanly intercept requests, validate JWTs, enforce RBAC, and handle Razorpay webhook verifications securely.',
    color: 'var(--energy-emerald)'
  },
  {
    title: 'Cross-Platform Mobile (Expo)',
    desc: 'The student app needed to ship to both iOS and Android stores rapidly. Using React Native with Expo EAS Build bypassed complex local native setups, handled cloud builds, and allowed seamless Over-The-Air (OTA) updates.',
    color: 'var(--energy-amber)'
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
