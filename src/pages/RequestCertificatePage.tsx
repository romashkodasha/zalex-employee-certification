import { Typography } from '@mui/material';

import { CertificateForm } from '../features/request-certificate/components/CertificateForm';

export function RequestCertificatePage() {
  return (
    <>
      <Typography variant="h4" component="h1">
        Request Certificate
      </Typography>

      <Typography color="text.secondary">
        Submit a new employment certificate request.
      </Typography>

      <CertificateForm />
    </>
  );
}