import { FragmentedState } from './FragmentedState';
import { Float } from '@react-three/drei';

export function OriginCanvas() {
  return (
    <group>
      <ambientLight intensity={0.2} />
      <directionalLight position={[0, 5, 5]} intensity={0.5} color="#A1A1AA" />
      
      <Float speed={0.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <FragmentedState />
      </Float>
    </group>
  );
}
