export type AppRouteId = 'home' | 'onboarding' | 'messenger' | 'settings' | 'qvex';

export interface NavigationItem {
  id: AppRouteId;
  label: string;
  path: string;
  isPrimary: boolean;
}
