import { create } from 'zustand';

interface ScrollState {
  progress: number; // 0 to 1 overall progress
  velocity: number;
  direction: 'up' | 'down';
  activeSection: string;
  sectionProgress: number; // 0 to 1 progress within the active section
  setProgress: (p: number) => void;
  setVelocity: (v: number) => void;
  setDirection: (d: 'up' | 'down') => void;
  setActiveSection: (id: string) => void;
  setSectionProgress: (p: number) => void;
}

export const useScrollStore = create<ScrollState>((set) => ({
  progress: 0,
  velocity: 0,
  direction: 'down',
  activeSection: 'hero',
  sectionProgress: 0,
  setProgress: (p) => set({ progress: p }),
  setVelocity: (v) => set((state) => ({
    velocity: v,
    direction: v > 0 ? 'down' : v < 0 ? 'up' : state.direction,
  })),
  setDirection: (d) => set({ direction: d }),
  setActiveSection: (id) => set({ activeSection: id }),
  setSectionProgress: (p) => set({ sectionProgress: p }),
}));
