import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollStore } from '../../app/store/useScrollStore';

const nodes = [
  { id: 'auth', label: 'SSO / Auth', pos: [-3, 0, 0] },
  { id: 'gateway', label: 'API Gateway', pos: [-1, 0, 0] },
  { id: 'services', label: 'Microservices', pos: [1, 1, 0] },
  { id: 'db', label: 'Data Warehouse', pos: [3, 0, 0] },
];

export function BusinessWorkflow() {
  const groupRef = useRef<THREE.Group>(null);
  const activeSection = useScrollStore((state) => state.activeSection);
  const isVisible = activeSection === 'employee-reward';

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    groupRef.current.position.y = Math.sin(time * 0.5) * 0.1;
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {nodes.map((node) => (
        <group key={node.id} position={node.pos as [number, number, number]}>
          <mesh>
            <boxGeometry args={[0.8, 0.8, 0.8]} />
            <meshBasicMaterial color="#8A2BE2" transparent opacity={0.3} wireframe />
          </mesh>
          <mesh>
            <boxGeometry args={[0.7, 0.7, 0.7]} />
            <meshBasicMaterial color="#8A2BE2" transparent opacity={0.1} />
          </mesh>
          {isVisible && (
            <Html center position={[0, 0.8, 0]}>
              <span className="text-xs font-mono text-text-primary whitespace-nowrap bg-surface-void/80 px-2 py-1 rounded backdrop-blur-md border border-surface-border">
                {node.label}
              </span>
            </Html>
          )}
        </group>
      ))}

      {/* Connection Lines */}
      <mesh position={[-2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 1.2]} />
        <meshBasicMaterial color="#00F0FF" transparent opacity={0.5} />
      </mesh>
      
      <mesh position={[0, 0.5, 0]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.02, 0.02, 2.8]} />
        <meshBasicMaterial color="#00F0FF" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}
