import { useMemo } from 'react';

interface NodeFieldProps {
  progress: number;
}

interface Node {
  id: string;
  label: string;
  category: string;
  color: string;
  // Scattered position (random)
  sx: number;
  sy: number;
  // Clustered position (grouped by category)
  cx: number;
  cy: number;
}

// Seeded pseudo-random for consistent positions across renders
function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

const CATEGORIES = [
  { name: 'Auth & Security', color: 'amber', cx: 20, cy: 30 },
  { name: 'Database & Storage', color: 'emerald', cx: 80, cy: 30 },
  { name: 'Real-time & Events', color: 'cyan', cx: 50, cy: 20 },
  { name: 'Backend Services', color: 'violet', cx: 20, cy: 70 },
  { name: 'Frontend & UI', color: 'rose', cx: 80, cy: 70 },
];

const RAW_NODES = [
  // Auth & Security
  { label: 'JWT', category: 'Auth & Security' },
  { label: 'RBAC', category: 'Auth & Security' },
  { label: 'OAuth2', category: 'Auth & Security' },
  { label: 'bcrypt', category: 'Auth & Security' },
  { label: 'OIDC', category: 'Auth & Security' },
  { label: 'CORS', category: 'Auth & Security' },
  // Database & Storage
  { label: 'PostgreSQL', category: 'Database & Storage' },
  { label: 'Prisma', category: 'Database & Storage' },
  { label: 'Redis', category: 'Database & Storage' },
  { label: 'Supabase', category: 'Database & Storage' },
  { label: 'MongoDB', category: 'Database & Storage' },
  { label: 'Cloudinary', category: 'Database & Storage' },
  // Real-time & Events
  { label: 'Socket.IO', category: 'Real-time & Events' },
  { label: 'WebSocket', category: 'Real-time & Events' },
  { label: 'Pub/Sub', category: 'Real-time & Events' },
  { label: 'SSE', category: 'Real-time & Events' },
  { label: 'Event Bus', category: 'Real-time & Events' },
  // Backend Services
  { label: 'Node.js', category: 'Backend Services' },
  { label: 'Express', category: 'Backend Services' },
  { label: 'FastAPI', category: 'Backend Services' },
  { label: 'Pydantic', category: 'Backend Services' },
  { label: 'REST API', category: 'Backend Services' },
  { label: 'Kubernetes', category: 'Backend Services' },
  // Frontend & UI
  { label: 'React', category: 'Frontend & UI' },
  { label: 'Next.js', category: 'Frontend & UI' },
  { label: 'React Native', category: 'Frontend & UI' },
  { label: 'Tailwind', category: 'Frontend & UI' },
  { label: 'Framer Motion', category: 'Frontend & UI' },
  { label: 'Redux', category: 'Frontend & UI' },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function NodeField({ progress }: NodeFieldProps) {
  // Phase 3: 0.30 – 0.55 → nodes cluster
  // Phase 4: 0.55 – 0.70 → camera pullback, connections multiply

  const phase3 = progress > 0.25 ? Math.min(1, (progress - 0.25) / 0.25) : 0;
  const phase4 = progress > 0.55 ? Math.min(1, (progress - 0.55) / 0.15) : 0;

  // Build nodes with pre-calculated positions
  const nodes: Node[] = useMemo(() => {
    return RAW_NODES.map((raw, i) => {
      const cat = CATEGORIES.find(c => c.name === raw.category)!;
      const seed = i;
      const angleOffset = seededRandom(seed * 7) * Math.PI * 2;
      const radiusOffset = seededRandom(seed * 13) * 10;
      
      return {
        id: `node-${i}`,
        label: raw.label,
        category: raw.category,
        color: cat.color,
        // Scattered: spread across the entire viewport
        sx: 10 + seededRandom(seed * 3) * 80,
        sy: 10 + seededRandom(seed * 5) * 80,
        // Clustered: near their category center with slight offset
        cx: cat.cx + Math.cos(angleOffset) * radiusOffset,
        cy: cat.cy + Math.sin(angleOffset) * radiusOffset,
      };
    });
  }, []);

  // Connection lines between same-category nodes
  const connections = useMemo(() => {
    const lines: { x1: number; y1: number; x2: number; y2: number; color: string }[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].category === nodes[j].category) {
          lines.push({
            x1: nodes[i].cx,
            y1: nodes[i].cy,
            x2: nodes[j].cx,
            y2: nodes[j].cy,
            color: nodes[i].color,
          });
        }
      }
    }
    return lines;
  }, [nodes]);

  // Cross-category connections for Phase 4
  const crossConnections = useMemo(() => {
    const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];
    for (let i = 0; i < nodes.length; i += 2) {
      for (let j = 1; j < nodes.length; j += 3) {
        if (nodes[i].category !== nodes[j].category) {
          lines.push({
            x1: nodes[i].cx,
            y1: nodes[i].cy,
            x2: nodes[j].cx,
            y2: nodes[j].cy,
          });
        }
      }
    }
    return lines;
  }, [nodes]);

  const appearProgress = Math.min(1, Math.max(0, (progress - 0.20) / 0.10));
  const isVisible = progress > 0.18 && progress < 0.85;
  const scaleDown = 1 - phase4 * 0.3; // camera pullback

  if (!isVisible) return null;

  return (
    <div
      className="absolute inset-0 z-10"
      style={{
        opacity: appearProgress * (progress < 0.75 ? 1 : Math.max(0, 1 - (progress - 0.75) / 0.10)),
        transform: `scale(${scaleDown})`,
        willChange: 'transform, opacity',
      }}
    >
      {/* SVG connection lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <filter id="line-glow">
            <feGaussianBlur stdDeviation="0.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Same-category connections */}
        {connections.map((line, i) => {
          const x1 = lerp(nodes[Math.floor(i / 3)]?.sx ?? line.x1, line.x1, phase3);
          const y1 = lerp(nodes[Math.floor(i / 3)]?.sy ?? line.y1, line.y1, phase3);
          const x2 = lerp(nodes[Math.floor(i / 2)]?.sx ?? line.x2, line.x2, phase3);
          const y2 = lerp(nodes[Math.floor(i / 2)]?.sy ?? line.y2, line.y2, phase3);

          return (
            <line
              key={`conn-${i}`}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={`var(--energy-${line.color})`}
              strokeWidth="0.15"
              strokeOpacity={phase3 * 0.5}
              vectorEffect="non-scaling-stroke"
              filter="url(#line-glow)"
            />
          );
        })}

        {/* Cross-category connections (Phase 4) */}
        {crossConnections.map((line, i) => (
          <line
            key={`cross-${i}`}
            x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2}
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="0.08"
            strokeOpacity={phase4 * 0.3}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {/* Category labels (appear during clustering) */}
      {phase3 > 0.5 && CATEGORIES.map((cat) => (
        <div
          key={cat.name}
          className="absolute font-mono text-xs tracking-widest uppercase pointer-events-none"
          style={{
            left: `${cat.cx}%`,
            top: `${cat.cy - 12}%`,
            transform: 'translate(-50%, -50%)',
            color: `var(--energy-${cat.color})`,
            opacity: (phase3 - 0.5) * 2 * (1 - phase4 * 0.5),
            textShadow: `0 0 20px var(--energy-${cat.color})`,
          }}
        >
          {cat.name}
        </div>
      ))}

      {/* Nodes */}
      {nodes.map((node, i) => {
        const x = lerp(node.sx, node.cx, phase3);
        const y = lerp(node.sy, node.cy, phase3);
        const staggeredAppear = Math.min(1, Math.max(0, (appearProgress - i * 0.02)));

        return (
          <div
            key={node.id}
            className="absolute flex items-center justify-center pointer-events-none"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: 'translate(-50%, -50%)',
              opacity: staggeredAppear,
              willChange: 'left, top, opacity',
            }}
          >
            {/* Glow ring */}
            <div
              className="absolute w-10 h-10 md:w-14 md:h-14 rounded-full"
              style={{
                background: `radial-gradient(circle, var(--energy-${node.color}) 0%, transparent 70%)`,
                opacity: 0.15 + phase3 * 0.15,
              }}
            />
            {/* Core dot */}
            <div
              className="w-2 h-2 md:w-3 md:h-3 rounded-full relative z-10"
              style={{
                backgroundColor: `var(--energy-${node.color})`,
                boxShadow: `0 0 8px var(--energy-${node.color}), 0 0 20px var(--energy-${node.color})`,
              }}
            />
            {/* Label */}
            <span
              className="absolute top-full mt-1 font-mono text-[9px] md:text-[10px] whitespace-nowrap text-text-tertiary"
              style={{ opacity: 0.4 + phase3 * 0.6 }}
            >
              {node.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
