import { EcosystemGraph } from './EcosystemGraph';
import { Float } from '@react-three/drei';

export function EngineeringCanvas() {
  return (
    <group>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 0, 0]} intensity={1} color="#8A2BE2" />
      
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
        <EcosystemGraph />
      </Float>
    </group>
  );
}
