import { create } from 'zustand';

export type AppInitializationStatus = 'idle' | 'booting' | 'ready' | 'error';

interface AppState {
  initializationStatus: AppInitializationStatus;
  initializationError: string | null;
  hasCompletedOnboarding: boolean;
  setInitializationStatus: (status: AppInitializationStatus) => void;
  setInitializationError: (error: string | null) => void;
  setHasCompletedOnboarding: (value: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  initializationStatus: 'idle',
  initializationError: null,
  hasCompletedOnboarding: false,
  setInitializationStatus: (initializationStatus) => set({ initializationStatus }),
  setInitializationError: (initializationError) =>
    set({
      initializationError,
      initializationStatus: initializationError ? 'error' : 'ready',
    }),
  setHasCompletedOnboarding: (hasCompletedOnboarding) => set({ hasCompletedOnboarding }),
}));
