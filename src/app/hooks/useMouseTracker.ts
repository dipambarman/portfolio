import { useEffect, useRef } from 'react';
import { useMouseStore } from '../store/useMouseStore';

/**
 * Global mouse tracker. Mount once at App root.
 * Updates the mouse store at ~60fps via requestAnimationFrame.
 */
export function useMouseTracker() {
  const prevPos = useRef({ x: 0, y: 0 });
  const movingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafId = useRef<number>(0);
  const latestEvent = useRef<MouseEvent | null>(null);

  useEffect(() => {
    const store = useMouseStore.getState();

    const handleMouseMove = (e: MouseEvent) => {
      latestEvent.current = e;

      // Determine cursor target from data attribute
      const el = e.target as HTMLElement;
      const cursorAttr = el.closest('[data-cursor]')?.getAttribute('data-cursor') ?? null;
      store.setTarget(cursorAttr);

      // Mark as moving, reset idle timer
      store.setIsMoving(true);
      if (movingTimeout.current) clearTimeout(movingTimeout.current);
      movingTimeout.current = setTimeout(() => {
        useMouseStore.getState().setIsMoving(false);
      }, 200);
    };

    const tick = () => {
      if (latestEvent.current) {
        const e = latestEvent.current;
        // Normalize to -1..1
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = -(e.clientY / window.innerHeight) * 2 + 1;

        // Velocity
        const vx = x - prevPos.current.x;
        const vy = y - prevPos.current.y;

        useMouseStore.getState().setPosition(x, y);
        useMouseStore.getState().setVelocity(vx, vy);

        prevPos.current = { x, y };
        latestEvent.current = null;
      }
      rafId.current = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId.current);
      if (movingTimeout.current) clearTimeout(movingTimeout.current);
    };
  }, []);
}
