import { BusinessWorkflow } from './BusinessWorkflow';
import { Float } from '@react-three/drei';

export function EnterpriseCanvas() {
  return (
    <group>
      <ambientLight intensity={0.4} />
      <directionalLight position={[-5, 10, 5]} intensity={1} color="#8A2BE2" />
      
      <Float speed={1} rotationIntensity={0.05} floatIntensity={0.1}>
        <BusinessWorkflow />
      </Float>
    </group>
  );
}
