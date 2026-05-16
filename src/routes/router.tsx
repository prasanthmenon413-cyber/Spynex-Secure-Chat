import { createBrowserRouter } from 'react-router-dom';

import { App } from '@app/App';
import { LandingRoute } from '@routes/LandingRoute';
import { NotFoundRoute } from '@routes/NotFoundRoute';

type AppRouter = ReturnType<typeof createBrowserRouter>;

export const router: AppRouter = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFoundRoute />,
    children: [
      { index: true, element: <LandingRoute /> },
      { path: '*', element: <NotFoundRoute /> },
    ],
  },
]);
