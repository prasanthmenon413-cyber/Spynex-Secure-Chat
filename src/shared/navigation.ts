import type { NavigationItem } from '@types';

export const primaryNavigation: readonly NavigationItem[] = [
  { id: 'home', label: 'Home', path: '/', isPrimary: true },
  { id: 'onboarding', label: 'Onboard', path: '/onboarding', isPrimary: true },
  { id: 'messenger', label: 'Messages', path: '/app', isPrimary: true },
  { id: 'settings', label: 'Settings', path: '/app/settings', isPrimary: false },
  { id: 'qvex', label: 'QVEX', path: '/qvex', isPrimary: false },
] as const;
