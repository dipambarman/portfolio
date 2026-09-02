const events = [
  { id: '01', title: 'Dynamic Theme Catalog', desc: 'Filter and view details for various event categories with transparent pricing structures, powered by the Theme Service.', status: 'amber' },
  { id: '02', title: 'Interactive Cost Calculator', desc: 'Estimate total event expenses in real-time based on guest counts, venue selection, and optional add-on services.', status: 'cyan' },
  { id: '03', title: 'Date Availability & Booking', desc: 'Real-time validation of availability, preventing overlapping slot bookings and ensuring conflict-free scheduling.', status: 'violet' },
  { id: '04', title: 'Integrated Razorpay Payments', desc: 'Secure order creation, payment modal handling, and server-side HMAC SHA-256 signature verification.', status: 'rose' },
  { id: '05', title: 'Event-Driven Notifications', desc: 'Automated transactional emails dispatched asynchronously using RabbitMQ message queues and Resend SMTP.', status: 'emerald' },
  { id: '06', title: 'Interactive User Profile', desc: 'Dedicated client portal to track active/past bookings, view invoices, and manage the event lifecycle.', status: 'warning' }
];

export function SystemWorkflow() {
  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">System Workflow</span>
        <h2 className="type-title text-text-primary">End-to-End Event Management</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {events.map((event) => (
          <div key={event.id} className="glass-ambient p-6 rounded-xl flex gap-6 reality-bend hover:glass-structural group transition-all duration-300">
            <div className="flex-shrink-0 pt-1">
              <div 
                className={`w-8 h-8 rounded-full border flex items-center justify-center reality-bend-content`}
                style={{ 
                  borderColor: `var(--color-${event.status})`,
                  color: `var(--color-${event.status})` 
                }}
              >
                <span className="type-system text-[10px]">{event.id}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 reality-bend-content">
              <h3 className="type-heading text-text-primary group-hover:text-white transition-colors">{event.title}</h3>
              <p className="type-body text-text-secondary">{event.desc}</p>
              <div className="mt-2">
                <span className="type-system text-[10px] uppercase tracking-wider" style={{ color: `var(--color-${event.status})` }}>
                  System Feature // {event.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
