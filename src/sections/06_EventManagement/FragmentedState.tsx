import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollStore } from '../../app/store/useScrollStore';

export function FragmentedState() {
  const groupRef = useRef<THREE.Group>(null);
  const activeSection = useScrollStore((state) => state.activeSection);
  const isVisible = activeSection === 'event-management';

  // Generate some random fragmented shapes
  const fragments = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    pos: [
      (Math.random() - 0.5) * 6,
      (Math.random() - 0.5) * 6,
      (Math.random() - 0.5) * 4
    ],
    rot: [
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      0
    ],
    scale: 0.2 + Math.random() * 0.3
  }));

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = time * 0.05;
    groupRef.current.rotation.x = time * 0.02;
  });

  return (
    <group ref={groupRef} position={[0, 0, -2]}>
      {fragments.map((frag) => (
        <mesh 
          key={frag.id} 
          position={frag.pos as [number, number, number]} 
          rotation={frag.rot as [number, number, number]}
          scale={frag.scale}
        >
          <tetrahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color="#A1A1AA" wireframe transparent opacity={0.4} />
        </mesh>
      ))}

      {isVisible && (
        <Html center position={[0, 0, 0]}>
          <span className="text-xs font-mono text-text-tertiary tracking-widest bg-surface-void/50 px-2 py-1 rounded border border-surface-border backdrop-blur-sm whitespace-nowrap">
            FRAGMENTED WORKFLOWS
          </span>
        </Html>
      )}
    </group>
  );
}
