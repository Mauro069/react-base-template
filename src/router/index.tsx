import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import { Layout } from '@components/layout/Layout';
import { HomePage } from '@pages/Home';
import { NotFoundPage } from '@pages/NotFound';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      // Add more routes here:
      // {
      //   path: 'about',
      //   element: <AboutPage />,
      // },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
