import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { InstancedMesh, Object3D, Vector3 } from 'three';
import { useMouseStore } from '../../app/store/useMouseStore';

export function HeroNetwork() {
  const meshRef = useRef<InstancedMesh>(null);
  const count = 300;
  const dummy = useMemo(() => new Object3D(), []);
  
  // Base positions and properties for particles
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 25;
      const y = (Math.random() - 0.5) * 25;
      const z = (Math.random() - 0.5) * 15;
      const speed = 0.001 + Math.random() * 0.002;
      temp.push({ base: new Vector3(x, y, z), current: new Vector3(x, y, z), speed });
    }
    return temp;
  }, [count]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    const mouse = useMouseStore.getState().position;
    
    // Project mouse coordinates into rough 3D space (assuming z=0 plane)
    // The multiplier depends on camera distance/FOV. 15 works well for fov:45, z:5
    const mouse3D = new Vector3(mouse.x * 15, mouse.y * 10, 0);
    
    particles.forEach((particle, i) => {
      // Gentle base drift
      const t = time * particle.speed * 10;
      const targetX = particle.base.x + Math.sin(t) * 2;
      const targetY = particle.base.y + Math.cos(t) * 2;
      const targetZ = particle.base.z + Math.sin(t) * 2;
      
      const targetPos = new Vector3(targetX, targetY, targetZ);
      
      // Calculate distance to mouse
      const distToMouse = targetPos.distanceTo(mouse3D);
      const repulsionRadius = 4;
      
      if (distToMouse < repulsionRadius) {
        // Repel from mouse
        const force = (repulsionRadius - distToMouse) / repulsionRadius;
        const pushDir = targetPos.clone().sub(mouse3D).normalize();
        targetPos.add(pushDir.multiplyScalar(force * 2));
      }
      
      // Smoothly interpolate current position towards target position
      particle.current.lerp(targetPos, delta * 3);
      
      dummy.position.copy(particle.current);
      
      // Scale up slightly if close to mouse (glow/activate effect)
      const scale = distToMouse < 3 ? 1.5 + (3 - distToMouse) * 0.5 : 1;
      dummy.scale.setScalar(scale);
      
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    
    meshRef.current.instanceMatrix.needsUpdate = true;
    
    // Subtle breathing of the whole network
    const breathe = Math.sin(time * 0.5) * 0.05 + 1;
    meshRef.current.scale.set(breathe, breathe, breathe);
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.03, 8, 8]} />
      <meshBasicMaterial color="#00F0FF" transparent opacity={0.7} />
    </instancedMesh>
  );
}
