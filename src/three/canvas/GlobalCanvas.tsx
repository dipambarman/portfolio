import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import { Suspense } from 'react';
import type { ReactNode } from 'react';
import { SceneManager } from './SceneManager';

interface GlobalCanvasProps {
  children?: ReactNode;
}

export function GlobalCanvas({ children }: GlobalCanvasProps) {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ width: '100vw', height: '100vh' }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <color attach="background" args={['#0a0101']} />
        <Suspense fallback={null}>
          <SceneManager />
          {children}
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
