import { create } from 'zustand';

export type ThemeMode = 'dark';

interface ThemeState {
  mode: ThemeMode;
  accentGlowEnabled: boolean;
  setAccentGlowEnabled: (enabled: boolean) => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  mode: 'dark',
  accentGlowEnabled: true,
  setAccentGlowEnabled: (accentGlowEnabled) => set({ accentGlowEnabled }),
}));
