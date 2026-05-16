import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type AccentMode = 'spynex' | 'mono';
export type DensityMode = 'comfortable' | 'compact';

interface UiState {
  accent: AccentMode;
  density: DensityMode;
  sidebarOpen: boolean;
  reducedMotion: boolean;

  setAccent: (accent: AccentMode) => void;
  setDensity: (density: DensityMode) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setReducedMotion: (value: boolean) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      accent: 'spynex',
      density: 'comfortable',
      sidebarOpen: true,
      reducedMotion: false,

      setAccent: (accent) => set({ accent }),
      setDensity: (density) => set({ density }),
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
    }),
    {
      name: 'spynex:ui',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
);
