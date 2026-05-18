import type { DeviceFormFactor } from '@types';

export const breakpoints = {
  xs: 360,
  mobile: 430,
  tablet: 768,
  desktop: 1024,
  wide: 1440,
  ultra: 1920,
} as const;

export function getDeviceFormFactor(width: number): DeviceFormFactor {
  if (width >= breakpoints.ultra) return 'ultra';
  if (width >= breakpoints.desktop) return 'desktop';
  if (width >= breakpoints.tablet) return 'tablet';
  return 'mobile';
}
