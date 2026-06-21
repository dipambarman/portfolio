import { ReactLenis } from 'lenis/react';
import type { ReactNode } from 'react';
import { useScrollStore } from '../../app/store/useScrollStore';

interface SmoothScrollProps {
  children: ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const setVelocity = useScrollStore((state) => state.setVelocity);
  const setProgress = useScrollStore((state) => state.setProgress);

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.15, // Faster, tighter lerp (less soft)
        duration: 0.8, // Shorter scroll duration
        smoothWheel: true,
      }}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onScroll={(e: any) => {
        setVelocity(e.velocity);
        setProgress(e.progress);
      }}
    >
      {children}
    </ReactLenis>
  );
}
