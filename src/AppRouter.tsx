import {
  createBrowserRouter,
  Navigate,
  Outlet,
  RouterProvider,
} from 'react-router-dom';

import { ErrorPage } from '@app/routes';
import { ApartmentsPage } from '@modules/apartments';
import { BookingsPage } from '@modules/bookings';
import { CitiesPage } from '@modules/cities';
import { SettingsPage } from '@modules/settings';
import { AppLayout, MainHeader, MainSidebar } from '@shared';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Outlet />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: (
          <AppLayout header={<MainHeader />} sidebar={<MainSidebar />} />
        ),
        children: [
          { index: true, element: <Navigate to="bookings" replace /> },
          { path: 'bookings', element: <BookingsPage /> },
          { path: 'apartments', element: <ApartmentsPage /> },
          { path: 'cities', element: <CitiesPage /> },
          { path: 'settings', element: <SettingsPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <ErrorPage /> },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
