import { CoreNode } from './CoreNode';
import { Float } from '@react-three/drei';

export function CommandCanvas() {
  return (
    <group>
      <ambientLight intensity={0.5} />
      <directionalLight position={[0, 0, 5]} intensity={2} color="#00F0FF" />
      
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <CoreNode />
      </Float>
    </group>
  );
}
