import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useEcosystemStore } from '../../app/store/useEcosystemStore';

// Mock data based on the architecture blueprint
const ecosystemNodes = [
  { id: 'backend', label: 'Backend Engineering', pos: [-2, 1, 0], techs: ['Node.js', 'Express', 'PostgreSQL'] },
  { id: 'frontend', label: 'Frontend Engineering', pos: [2, 1, 0], techs: ['React', 'TypeScript', 'Tailwind'] },
  { id: 'database', label: 'Database Architecture', pos: [-1, -1.5, 0], techs: ['PostgreSQL', 'Prisma', 'Redis'] },
];

export function EcosystemGraph() {
  const groupRef = useRef<THREE.Group>(null);
  const hoveredDomain = useEcosystemStore((state) => state.hoveredDomain);
  const setHoveredDomain = useEcosystemStore((state) => state.setHoveredDomain);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    // Gentle drift of the entire ecosystem
    groupRef.current.position.y = Math.sin(time * 0.5) * 0.1;
    groupRef.current.rotation.y = Math.sin(time * 0.2) * 0.05;
  });

  return (
    <group ref={groupRef}>
      {ecosystemNodes.map((node) => (
        <group key={node.id} position={node.pos as [number, number, number]}>
          {/* The 3D Node */}
          <mesh
            onPointerEnter={() => setHoveredDomain(node.id)}
            onPointerLeave={() => setHoveredDomain(null)}
          >
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshBasicMaterial 
              color={hoveredDomain === node.id ? '#ff4500' : '#52525B'} 
            />
          </mesh>
        </group>
      ))}
      
      {/* Core Node */}
      <group position={[0, 0, -1]}>
        <mesh>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshBasicMaterial color="#d62828" />
        </mesh>
      </group>
    </group>
  );
}
