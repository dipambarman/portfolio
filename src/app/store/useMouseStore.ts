import { create } from 'zustand';

interface MouseState {
  /** Normalized screen coordinates: -1 (left/top) to 1 (right/bottom) */
  position: { x: number; y: number };
  /** Cursor velocity in normalized units per frame */
  velocity: { x: number; y: number };
  /** True if cursor has moved in the last 200ms */
  isMoving: boolean;
  /** The data-cursor attribute of the element under the cursor */
  target: string | null;

  setPosition: (x: number, y: number) => void;
  setVelocity: (x: number, y: number) => void;
  setIsMoving: (moving: boolean) => void;
  setTarget: (target: string | null) => void;
}

export const useMouseStore = create<MouseState>((set) => ({
  position: { x: 0, y: 0 },
  velocity: { x: 0, y: 0 },
  isMoving: false,
  target: null,

  setPosition: (x, y) => set({ position: { x, y } }),
  setVelocity: (x, y) => set({ velocity: { x, y } }),
  setIsMoving: (moving) => set({ isMoving: moving }),
  setTarget: (target) => set({ target }),
}));
