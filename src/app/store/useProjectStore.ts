import { create } from 'zustand';

interface ProjectState {
  activeProject: string | null;
  setActiveProject: (project: string | null) => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  activeProject: null,
  setActiveProject: (project) => set({ activeProject: project }),
}));
