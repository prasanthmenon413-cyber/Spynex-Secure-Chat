import { createBrowserRouter } from 'react-router-dom';

import { App } from '@app/App';
import { LandingRoute } from '@routes/LandingRoute';
import { NotFoundRoute } from '@routes/NotFoundRoute';
import { SplashScreen } from '@/screens/SplashScreen';
import { DisplayNameScreen } from '@/screens/DisplayNameScreen';
import { RestoreAccountScreen } from '@/screens/RestoreAccountScreen';

type AppRouter = ReturnType<typeof createBrowserRouter>;

export const router: AppRouter = createBrowserRouter([
  {
    path: '/',
    element: <SplashScreen />,
  },
  {
    path: '/home',
    element: <App />,
    errorElement: <NotFoundRoute />,
    children: [
      { index: true, element: <LandingRoute /> },
      { path: '*', element: <NotFoundRoute /> },
    ],
  },
  {
    path: '/onboarding/display-name',
    element: <DisplayNameScreen />,
  },
  {
    path: '/auth/restore',
    element: <RestoreAccountScreen />,
  },
]);
