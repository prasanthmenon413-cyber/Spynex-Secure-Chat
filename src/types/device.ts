export type DeviceFormFactor = 'mobile' | 'tablet' | 'desktop' | 'ultra';

export interface ViewportState {
  width: number;
  height: number;
  formFactor: DeviceFormFactor;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isUltraWide: boolean;
  isTouch: boolean;
  isStandalone: boolean;
  safeArea: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
}
