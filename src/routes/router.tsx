import { createBrowserRouter } from 'react-router-dom';

import { App } from '@app/App';
import {
  AppDashboardPage,
  HomePage,
  NotFoundPage,
  OnboardingPage,
  QvexModePage,
  SettingsPage,
} from '@pages';

type AppRouter = ReturnType<typeof createBrowserRouter>;

export const router: AppRouter = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'onboarding', element: <OnboardingPage /> },
      { path: 'app', element: <AppDashboardPage /> },
      { path: 'app/settings', element: <SettingsPage /> },
      { path: 'qvex', element: <QvexModePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
