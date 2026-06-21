const events = [
  { id: '01', title: 'OIDC Authentication', desc: 'User logs in via IDP. Auth Service validates JWT token and User Service syncs profile via JIT provisioning.', status: 'cyan' },
  { id: '02', title: 'Peer Recognition', desc: 'Employee submits recognition. Service validates request and checks Wallet Service for sufficient balance.', status: 'violet' },
  { id: '03', title: 'Event Publication', desc: 'A RECOGNITION_GIVEN event is published asynchronously to the Redis message queue.', status: 'amber' },
  { id: '04', title: 'Ledger Settlement', desc: 'Wallet Service credits receiver and debits sender. Optimistic locking prevents concurrent race conditions.', status: 'emerald' },
  { id: '05', title: 'Reward Redemption', desc: 'Employee spends points. Reward Service verifies stock and triggers admin approval workflows if required.', status: 'amber' },
  { id: '06', title: 'Aggregated Analytics', desc: 'Analytics Service consumes Redis events to update real-time engagement counters and department metrics.', status: 'rose' }
];

export function SystemWorkflow() {
  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">System Workflow</span>
        <h2 className="type-title text-text-primary">6-Step Microservices Event Loop</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {events.map((event) => (
          <div key={event.id} className="glass-ambient p-6 rounded-xl flex gap-6 reality-bend hover:glass-structural group transition-all duration-300">
            <div className="flex-shrink-0 pt-1">
              <div 
                className={`w-8 h-8 rounded-full border flex items-center justify-center reality-bend-content`}
                style={{ 
                  borderColor: `var(--energy-${event.status})`,
                  color: `var(--energy-${event.status})` 
                }}
              >
                <span className="type-system text-[10px]">{event.id}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 reality-bend-content">
              <h3 className="type-heading text-text-primary group-hover:text-white transition-colors">{event.title}</h3>
              <p className="type-body text-text-secondary">{event.desc}</p>
              <div className="mt-2">
                <span className="type-system text-[10px] uppercase tracking-wider" style={{ color: `var(--energy-${event.status})` }}>
                  System Event // {event.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
