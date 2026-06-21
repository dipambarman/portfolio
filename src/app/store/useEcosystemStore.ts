import { create } from 'zustand';

interface EcosystemState {
  hoveredDomain: string | null;
  setHoveredDomain: (id: string | null) => void;
  scrollPhase: 'hidden' | 'expanding' | 'interactive' | 'converging';
  setScrollPhase: (phase: 'hidden' | 'expanding' | 'interactive' | 'converging') => void;
}

export const useEcosystemStore = create<EcosystemState>((set) => ({
  hoveredDomain: null,
  setHoveredDomain: (id) => set({ hoveredDomain: id }),
  scrollPhase: 'hidden',
  setScrollPhase: (phase) => set({ scrollPhase: phase }),
}));
