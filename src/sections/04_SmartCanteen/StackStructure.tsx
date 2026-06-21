
const layers = [
  {
    id: 'mobile',
    name: 'Student Mobile Application',
    desc: 'Built with React Native and Expo. State managed by Redux Toolkit with React Navigation for routing.',
    tags: ['React Native', 'Expo', 'Redux'],
    color: 'var(--energy-cyan)'
  },
  {
    id: 'web',
    name: 'Vendor & Admin Dashboards',
    desc: 'Web interfaces for role-based management. Built using React.js, Vite, Material UI, and Recharts for analytics.',
    tags: ['React.js', 'Vite', 'MUI'],
    color: 'var(--energy-violet)'
  },
  {
    id: 'api',
    name: 'Centralized Server Node',
    desc: 'Node.js and Express.js backend handling all REST API communications, JWT authentication, and Razorpay integration.',
    tags: ['Node.js', 'Express', 'JWT'],
    color: 'var(--energy-emerald)'
  },
  {
    id: 'realtime',
    name: 'Real-Time Event Engine',
    desc: 'Socket.IO integration for bidirectional WebSocket communication, pushing immediate order status updates to clients.',
    tags: ['Socket.IO', 'WebSockets'],
    color: 'var(--energy-amber)'
  },
  {
    id: 'data',
    name: 'Relational Data Layer',
    desc: 'PostgreSQL database modeling complex relations managed securely and strictly through Prisma ORM.',
    tags: ['PostgreSQL', 'Prisma'],
    color: 'var(--energy-rose)'
  }
];

export function StackStructure() {
  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">Architecture Layers</span>
        <h2 className="type-title text-text-primary">The Full-Stack Blueprint</h2>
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
