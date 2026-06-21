import { ArchitectureStack } from './ArchitectureStack';
import { Float } from '@react-three/drei';

export function CaseStudyCanvas() {
  return (
    <group>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 10, 5]} intensity={1} color="#00F0FF" />
      
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.1}>
        <ArchitectureStack />
      </Float>
    </group>
  );
}
