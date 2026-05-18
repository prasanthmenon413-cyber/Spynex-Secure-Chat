import { create } from 'zustand';

import { getDeviceFormFactor } from '@lib/breakpoints';
import type { ViewportState } from '@types';

const initialViewport: ViewportState = {
  width: 0,
  height: 0,
  formFactor: 'mobile',
  isMobile: true,
  isTablet: false,
  isDesktop: false,
  isUltraWide: false,
  isTouch: false,
  isStandalone: false,
  safeArea: {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
};

interface NavigatorWithStandalone extends Navigator {
  standalone?: boolean;
}

interface DeviceState {
  viewport: ViewportState;
  updateViewport: () => void;
}

function getStandaloneMode(): boolean {
  const navigatorWithStandalone: NavigatorWithStandalone = window.navigator;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    navigatorWithStandalone.standalone === true
  );
}

function readSafeAreaPx(property: string): number {
  const value = getComputedStyle(document.documentElement).getPropertyValue(property).trim();
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function createViewportState(): ViewportState {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const formFactor = getDeviceFormFactor(width);

  document.documentElement.style.setProperty('--app-height', `${height}px`);

  return {
    width,
    height,
    formFactor,
    isMobile: formFactor === 'mobile',
    isTablet: formFactor === 'tablet',
    isDesktop: formFactor === 'desktop' || formFactor === 'ultra',
    isUltraWide: formFactor === 'ultra',
    isTouch: window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0,
    isStandalone: getStandaloneMode(),
    safeArea: {
      top: readSafeAreaPx('--safe-top'),
      right: readSafeAreaPx('--safe-right'),
      bottom: readSafeAreaPx('--safe-bottom'),
      left: readSafeAreaPx('--safe-left'),
    },
  };
}

export const useDeviceStore = create<DeviceState>((set) => ({
  viewport: initialViewport,
  updateViewport: () => {
    set({ viewport: createViewportState() });
  },
}));
