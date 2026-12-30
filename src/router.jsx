import { createBrowserRouter, Navigate } from 'react-router-dom';
import RootLayout from './components/layout/RootLayout';
import { moved, routes } from './routes';

const lazyPage = (load) => async () => ({ Component: (await load()).default });

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    HydrateFallback: () => null,
    children: [
      ...routes.map(({ path, load }) => ({ path, lazy: lazyPage(load) })),
      // Old .html addresses (bookmarks, search results) go to the new routes.
      ...routes
        .filter(({ legacy }) => legacy)
        .map(({ path, legacy }) => ({ path: legacy, element: <Navigate to={path} replace /> })),
      ...moved.map(({ from, to }) => ({ path: from, element: <Navigate to={to} replace /> })),
      { path: '*', lazy: lazyPage(() => import('./pages/NotFound')) },
    ],
  },
]);
