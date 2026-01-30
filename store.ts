import { create } from 'zustand';
import { IncenseState } from './types';

interface AppState {
  incenseState: IncenseState;
  setIncenseState: (state: IncenseState) => void;
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;
  audioEnabled: boolean;
  toggleAudio: () => void;
}

export const useStore = create<AppState>((set) => ({
  incenseState: IncenseState.IDLE,
  setIncenseState: (state) => set({ incenseState: state }),
  scrollProgress: 0,
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  audioEnabled: false,
  toggleAudio: () => set((state) => ({ audioEnabled: !state.audioEnabled })),
}));
