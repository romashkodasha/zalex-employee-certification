import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { AppLayout } from '../components/AppLayout/AppLayout';

const RequestCertificatePage = lazy(() =>
  import('../pages/RequestCertificatePage').then(({ RequestCertificatePage }) => ({
    default: RequestCertificatePage,
  })),
);

const RequestsListPage = lazy(() =>
  import('../pages/RequestsListPage/RequestsListPage').then(({ RequestsListPage }) => ({
    default: RequestsListPage,
  })),
);

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route
          index
          element={<Navigate to="/request-certificate" replace />}
        />

        <Route
          path="request-certificate"
          element={<RequestCertificatePage />}
        />

        <Route
          path="requests-list"
          element={<RequestsListPage />}
        />

        <Route
          path="*"
          element={<Navigate to="/request-certificate" replace />}
        />
      </Route>
    </Routes>
  );
}
