import { Navigate, Route, Routes } from 'react-router-dom';

import { AppLayout } from '../components/AppLayout/AppLayout';
import { RequestCertificatePage } from '../pages/RequestCertificatePage';
import { RequestsListPage } from '../pages/RequestsListPage/RequestsListPage';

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