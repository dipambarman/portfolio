import { create } from 'zustand';

interface SystemState {
  isBooted: boolean;
  gpuTier: number; // 0 = low, 1 = mid, 2 = high
  isReducedMotion: boolean;
  setBooted: (status: boolean) => void;
  setGpuTier: (tier: number) => void;
  setReducedMotion: (status: boolean) => void;
}

export const useSystemStore = create<SystemState>((set) => ({
  isBooted: false,
  gpuTier: 2, // Default to high until benchmarked
  isReducedMotion: false, // Default to false until checked
  setBooted: (status) => set({ isBooted: status }),
  setGpuTier: (tier) => set({ gpuTier: tier }),
  setReducedMotion: (status) => set({ isReducedMotion: status }),
}));
