import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type AccentMode = 'qyvex' | 'mono';
export type DensityMode = 'comfortable' | 'compact';

interface UiState {
  accent: AccentMode;
  density: DensityMode;
  sidebarOpen: boolean;
  activeModalId: string | null;
  bottomNavVisible: boolean;
  reducedMotion: boolean;

  setAccent: (accent: AccentMode) => void;
  setDensity: (density: DensityMode) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setActiveModalId: (modalId: string | null) => void;
  setBottomNavVisible: (visible: boolean) => void;
  setReducedMotion: (value: boolean) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      accent: 'qyvex',
      density: 'comfortable',
      sidebarOpen: true,
      activeModalId: null,
      bottomNavVisible: true,
      reducedMotion: false,

      setAccent: (accent) => set({ accent }),
      setDensity: (density) => set({ density }),
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      setActiveModalId: (activeModalId) => set({ activeModalId }),
      setBottomNavVisible: (bottomNavVisible) => set({ bottomNavVisible }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
    }),
    {
      name: 'qyvex:ui',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
);
