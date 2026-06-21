import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface NodeData {
  x: number;
  y: number;
  label: string;
  short: string;
  color: string;
  isDiamond?: boolean;
}

// Coordinates for nodes on a virtual 1000x500 grid
const NODES: Record<string, NodeData> = {
  CLIENT: { x: 150, y: 250, label: 'Next.js Client', short: 'WEB', color: 'cyan' },
  OIDC: { x: 450, y: 100, label: 'OAuth2 / OIDC', short: 'AUTH', color: 'amber' },
  API: { x: 450, y: 250, label: 'FastAPI Backend', short: 'API', color: 'violet', isDiamond: true },
  REDIS: { x: 750, y: 150, label: 'Redis (Cache & MQ)', short: 'RDS', color: 'rose', isDiamond: true },
  DB: { x: 750, y: 350, label: 'PostgreSQL', short: 'DB', color: 'emerald' }
};

// Generates a smooth S-curve path
const createPath = (x1: number, y1: number, x2: number, y2: number) => {
  const midX = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
};

const PATHS = [
  { id: 'p1', d: createPath(NODES.CLIENT.x, NODES.CLIENT.y, NODES.OIDC.x, NODES.OIDC.y), color: 'var(--energy-cyan)' },
  { id: 'p2', d: createPath(NODES.CLIENT.x, NODES.CLIENT.y, NODES.API.x, NODES.API.y), color: 'var(--energy-violet)' },
  { id: 'p3', d: createPath(NODES.API.x, NODES.API.y, NODES.OIDC.x, NODES.OIDC.y), color: 'var(--energy-amber)' },
  { id: 'p4', d: createPath(NODES.API.x, NODES.API.y, NODES.REDIS.x, NODES.REDIS.y), color: 'var(--energy-rose)' },
  { id: 'p5', d: createPath(NODES.API.x, NODES.API.y, NODES.DB.x, NODES.DB.y), color: 'var(--energy-emerald)' },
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
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(124,58,237,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(124,58,237,0.2)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
        
        {/* SVG Path Layer (Responsive using viewBox) */}
        <svg 
          className="absolute inset-0 w-full h-full pointer-events-none z-0" 
          viewBox="0 0 1000 500" 
          preserveAspectRatio="none"
        >
          {/* Defs for gradients and glow filters */}
          <defs>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {PATHS.map((path, i) => (
            <g key={path.id}>
              {/* Dim base line */}
              <path 
                d={path.d} 
                fill="none" 
                stroke={path.color} 
                strokeWidth="1.5" 
                strokeOpacity="0.2"
                vectorEffect="non-scaling-stroke"
              />
              
              {/* Highlight line drawing in */}
              <motion.path 
                d={path.d} 
                fill="none" 
                stroke={path.color} 
                strokeWidth="2" 
                strokeOpacity="0.8"
                vectorEffect="non-scaling-stroke"
                filter="url(#glow)"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: i * 0.1 }}
              />

              {/* Data Packets Firing */}
              {isMounted && (
                <>
                  <circle r="4" fill="#ffffff" filter="url(#glow)">
                    <animateMotion dur={`${2 + Math.random()}s`} repeatCount="indefinite" path={path.d} />
                  </circle>
                  <circle r="2" fill={path.color} filter="url(#glow)">
                    <animateMotion dur={`${1.5 + Math.random()}s`} begin="0.5s" repeatCount="indefinite" path={path.d} />
                  </circle>
                </>
              )}
            </g>
          ))}
        </svg>

        {/* HTML Nodes Layer */}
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
                  style={{ borderColor: `var(--energy-${node.color})`, boxShadow: `0 0 20px rgba(var(--energy-${node.color}-rgb), 0.2)` }}
                >
                  {/* Pulsing rings */}
                  <div 
                    className={`absolute inset-0 border animate-ping opacity-30 ${isGateway ? 'rounded-xl' : 'rounded-full'}`}
                    style={{ borderColor: `var(--energy-${node.color})`, animationDuration: '3s' }}
                  />
                  <div 
                    className={`absolute inset-0 border animate-ping opacity-10 ${isGateway ? 'rounded-xl' : 'rounded-full'}`}
                    style={{ borderColor: `var(--energy-${node.color})`, animationDuration: '2s', animationDelay: '1s' }}
                  />
                  
                  <span className={`type-system font-bold text-xs md:text-sm tracking-wider ${isGateway ? '-rotate-45' : ''}`} style={{ color: `var(--energy-${node.color})` }}>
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
