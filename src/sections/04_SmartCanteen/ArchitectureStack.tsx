import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollStore } from '../../app/store/useScrollStore';

const layers = [
  { id: 'client', label: 'Client / App', y: 1.5, color: '#00F0FF' },
  { id: 'api', label: 'API / Logic', y: 0, color: '#8A2BE2' },
  { id: 'data', label: 'Database / Real-Time', y: -1.5, color: '#FF3366' },
];

export function ArchitectureStack() {
  const groupRef = useRef<THREE.Group>(null);
  const activeSection = useScrollStore((state) => state.activeSection);
  const isVisible = activeSection === 'smart-canteen';

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(time * 0.1) * 0.2;
    groupRef.current.position.y = Math.sin(time * 0.5) * 0.1;
  });

  return (
    <group ref={groupRef} position={[2, 0, 0]} rotation={[0.4, -0.4, 0]}>
      {layers.map((layer, index) => (
        <group key={layer.id} position={[0, layer.y, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[4, 4]} />
            <meshBasicMaterial 
              color={layer.color} 
              transparent 
              opacity={0.15} 
              wireframe 
            />
          </mesh>
          
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
            <planeGeometry args={[3.8, 3.8]} />
            <meshBasicMaterial 
              color={layer.color} 
              transparent 
              opacity={0.05} 
            />
          </mesh>

          {isVisible && (
            <Html position={[-2.5, 0, 0]} center>
              <div className="flex items-center gap-2 pointer-events-none">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: layer.color }} />
                <span className="text-sm font-mono text-text-primary whitespace-nowrap bg-surface-void/50 px-2 py-1 rounded backdrop-blur-sm border border-surface-border">
                  {layer.label}
                </span>
              </div>
            </Html>
          )}

          {/* Connective lines between layers */}
          {index < layers.length - 1 && (
            <mesh position={[0, -0.75, 0]}>
              <cylinderGeometry args={[0.01, 0.01, 1.5, 8]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}
