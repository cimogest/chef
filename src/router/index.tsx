import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ClientLayout from '../layouts/ClientLayout';
import HomePage from '../pages/client/HomePage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <ClientLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      // Add other client routes here: /restaurants, /cart, etc.
    ],
  },
  // Add other layouts/routes here: /resto, /admin
]);

const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
