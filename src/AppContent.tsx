import { BrowserRouter, Route, Routes } from 'react-router';

import { ApartmentsPage } from '@modules/apartments';
// import { HomePage } from '@modules/main';
import { AppLayout, ErrorPage } from '@shared';

import { MainHeader, MainSidebar } from './shared/components';

export const AppContent = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <AppLayout header={<MainHeader />} sidebar={<MainSidebar />} />
          }
        >
          <Route index element={<ApartmentsPage />} />
          <Route path="*" element={<ErrorPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
