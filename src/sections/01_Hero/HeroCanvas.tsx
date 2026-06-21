import { HeroNetwork } from './HeroNetwork';
import { Float } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useMouseStore } from '../../app/store/useMouseStore';
import * as THREE from 'three';

export function HeroCanvas() {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    if (!lightRef.current) return;
    const mouse = useMouseStore.getState().position;
    
    // Map mouse to 3D light position
    lightRef.current.position.set(mouse.x * 10, mouse.y * 10, 2);
    
    // Shift color between cyan and violet based on X position
    const color = new THREE.Color();
    color.lerpColors(new THREE.Color('#00F0FF'), new THREE.Color('#8A2BE2'), (mouse.x + 1) / 2);
    lightRef.current.color = color;
  });

  return (
    <group>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={0.5} color="#00F0FF" />
      <directionalLight position={[-10, -10, -5]} intensity={0.2} color="#8A2BE2" />
      
      {/* Mouse-following light */}
      <pointLight ref={lightRef} intensity={2} distance={15} decay={2} />
      
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
        <HeroNetwork />
      </Float>
    </group>
  );
}
