
const events = [
  { id: '01', title: 'User Authentication', desc: 'Secure login via centralized backend using bcrypt password hashing and stateless JWT tokens for RBAC.', status: 'cyan' },
  { id: '02', title: 'Menu & Payment', desc: 'Student selects items, SmartPass discounts evaluate automatically, and payment routes via Wallet or Razorpay gateway.', status: 'violet' },
  { id: '03', title: 'Real-Time Dispatch', desc: 'Database creates order record. Backend fires new_order event directly to Vendor Dashboard via Socket.IO.', status: 'amber' },
  { id: '04', title: 'State Progression', desc: 'Vendor transitions order from Pending → Confirmed → Preparing → Ready. Clients sync state immediately.', status: 'amber' },
  { id: '05', title: 'Order Collection', desc: 'Backend generates a unique pickup QR code. Vendor scans student QR at counter to securely mark order Completed.', status: 'emerald' },
  { id: '06', title: 'Admin Analytics', desc: 'Transaction is persisted in PostgreSQL. Admin dashboard live-updates revenue, food item trends, and system health.', status: 'emerald' }
];

export function OrderLifecycle() {
  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">System Workflow</span>
        <h2 className="type-title text-text-primary">6-Step Transaction Lifecycle</h2>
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
