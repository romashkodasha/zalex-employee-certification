import { Chip, type ChipProps } from '@mui/material';

import type { CertificateStatus } from '../../types/certificate';

const statusColors: Record<CertificateStatus, ChipProps['color']> = {
  New: 'info',
  Pending: 'warning',
  'Under Review': 'secondary',
  Done: 'success',
};

interface StatusChipProps {
  status: CertificateStatus;
}

export function StatusChip({ status }: StatusChipProps) {
  return (
    <Chip
      label={status}
      color={statusColors[status] ?? 'default'}
      size="small"
      variant="outlined"
    />
  );
}