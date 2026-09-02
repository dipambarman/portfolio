import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type NodeDef = {
  x: number;
  y: number;
  label: string;
  short: string;
  color: string;
  isDiamond?: boolean;
};

const NODES: Record<string, NodeDef> = {
  FRONTEND: { x: 80, y: 250, label: 'React SPA', short: 'WEB', color: 'cyan' },
  GATEWAY: { x: 250, y: 250, label: 'API Gateway', short: 'API', color: 'emerald', isDiamond: true },
  AUTH: { x: 450, y: 100, label: 'Auth Service', short: 'AUTH', color: 'rose' },
  THEME: { x: 450, y: 200, label: 'Theme Service', short: 'THEME', color: 'amber' },
  BOOKING: { x: 450, y: 300, label: 'Booking Service', short: 'BOOK', color: 'violet' },
  PAYMENT: { x: 450, y: 400, label: 'Payment Service', short: 'PAY', color: 'cyan' },
  RABBITMQ: { x: 650, y: 300, label: 'RabbitMQ', short: 'MSG', color: 'amber', isDiamond: true },
  NOTIFY: { x: 800, y: 300, label: 'Notification Svc', short: 'NOTIF', color: 'emerald' },
  DB: { x: 650, y: 150, label: 'MySQL (Docker)', short: 'DB', color: 'rose' },
};

const createPath = (x1: number, y1: number, x2: number, y2: number) => {
  const midX = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
};

const PATHS = [
  { id: 'p1', d: createPath(NODES.FRONTEND.x, NODES.FRONTEND.y, NODES.GATEWAY.x, NODES.GATEWAY.y), color: 'var(--color-warning)' },
  { id: 'p2', d: createPath(NODES.GATEWAY.x, NODES.GATEWAY.y, NODES.AUTH.x, NODES.AUTH.y), color: 'var(--color-warning)' },
  { id: 'p3', d: createPath(NODES.GATEWAY.x, NODES.GATEWAY.y, NODES.THEME.x, NODES.THEME.y), color: 'var(--color-warning)' },
  { id: 'p4', d: createPath(NODES.GATEWAY.x, NODES.GATEWAY.y, NODES.BOOKING.x, NODES.BOOKING.y), color: 'var(--color-warning)' },
  { id: 'p5', d: createPath(NODES.GATEWAY.x, NODES.GATEWAY.y, NODES.PAYMENT.x, NODES.PAYMENT.y), color: 'var(--color-warning)' },
  { id: 'p6', d: createPath(NODES.BOOKING.x, NODES.BOOKING.y, NODES.DB.x, NODES.DB.y), color: 'var(--color-warning)' },
  { id: 'p7', d: createPath(NODES.THEME.x, NODES.THEME.y, NODES.DB.x, NODES.DB.y), color: 'var(--color-warning)' },
  { id: 'p8', d: createPath(NODES.AUTH.x, NODES.AUTH.y, NODES.DB.x, NODES.DB.y), color: 'var(--color-warning)' },
  { id: 'p9', d: createPath(NODES.BOOKING.x, NODES.BOOKING.y, NODES.RABBITMQ.x, NODES.RABBITMQ.y), color: 'var(--color-warning)' },
  { id: 'p10', d: createPath(NODES.PAYMENT.x, NODES.PAYMENT.y, NODES.RABBITMQ.x, NODES.RABBITMQ.y), color: 'var(--color-warning)' },
  { id: 'p11', d: createPath(NODES.RABBITMQ.x, NODES.RABBITMQ.y, NODES.NOTIFY.x, NODES.NOTIFY.y), color: 'var(--color-warning)' },
];

export function SystemMap2D() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="flex flex-col gap-6 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">Neural Architecture</span>
        <h2 className="type-title text-text-primary">Microservices Data Flow</h2>
      </div>

      <div className="relative w-full aspect-[21/9] min-h-[400px] glass-structural rounded-2xl overflow-hidden reality-bend group">
        
        {/* Background Grid Matrix */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(252,211,77,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(252,211,77,0.2)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
        
        {/* SVG Path Layer (Responsive using viewBox) */}
        <svg 
          className="absolute inset-0 w-full h-full pointer-events-none z-0" 
          viewBox="0 0 1000 500" 
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="glow-eventpulse" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {PATHS.map((path, i) => (
            <g key={path.id}>
              <path 
                d={path.d} 
                fill="none" 
                stroke={path.color} 
                strokeWidth="1.5" 
                strokeOpacity="0.2"
                vectorEffect="non-scaling-stroke"
              />
              
              <motion.path 
                d={path.d} 
                fill="none" 
                stroke={path.color} 
                strokeWidth="2" 
                strokeOpacity="0.8"
                vectorEffect="non-scaling-stroke"
                filter="url(#glow-eventpulse)"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: i * 0.1 }}
              />

              {isMounted && (
                <>
                  <circle r="4" fill="#ffffff" filter="url(#glow-eventpulse)">
                    <animateMotion dur={`${2 + Math.random()}s`} repeatCount="indefinite" path={path.d} />
                  </circle>
                  <circle r="2" fill={path.color} filter="url(#glow-eventpulse)">
                    <animateMotion dur={`${1.5 + Math.random()}s`} begin="0.5s" repeatCount="indefinite" path={path.d} />
                  </circle>
                </>
              )}
            </g>
          ))}
        </svg>

        <div className="absolute inset-0 z-10">
          {Object.entries(NODES).map(([key, node]) => {
            const leftPct = (node.x / 1000) * 100;
            const topPct = (node.y / 500) * 100;
            const isGateway = node.isDiamond;

            return (
              <div 
                key={key}
                className="absolute flex flex-col items-center justify-center transform -translate-x-1/2 -translate-y-1/2 reality-bend-content"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              >
                <div 
                  className={`w-14 h-14 md:w-20 md:h-20 glass-focused flex items-center justify-center relative group-hover:scale-110 transition-transform duration-500
                    ${isGateway ? 'rounded-xl rotate-45' : 'rounded-full'}
                  `}
                  style={{ borderColor: `var(--color-warning)`, boxShadow: `0 0 20px rgba(252,211,77, 0.2)` }}
                >
                  <div 
                    className={`absolute inset-0 border animate-ping opacity-30 ${isGateway ? 'rounded-xl' : 'rounded-full'}`}
                    style={{ borderColor: `var(--color-warning)`, animationDuration: '3s' }}
                  />
                  <div 
                    className={`absolute inset-0 border animate-ping opacity-10 ${isGateway ? 'rounded-xl' : 'rounded-full'}`}
                    style={{ borderColor: `var(--color-warning)`, animationDuration: '2s', animationDelay: '1s' }}
                  />
                  
                  <span className={`type-system font-bold text-xs md:text-sm tracking-wider ${isGateway ? '-rotate-45 text-warning' : 'text-warning'}`}>
                    {node.short}
                  </span>
                </div>
                <span className="absolute top-[110%] mt-2 type-system text-xs md:text-sm text-text-secondary whitespace-nowrap bg-surface-base/80 px-2 py-1 rounded backdrop-blur-md border border-surface-border">
                  {node.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
