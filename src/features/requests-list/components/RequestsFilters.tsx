import { Button, MenuItem, TextField } from '@mui/material';

import type { CertificateStatus } from '../../../types/certificate';
import { defaultFilters, type CertificateFilters } from '../filters';

import styles from './RequestsFilters.module.css';

interface RequestsFiltersProps {
  filters: CertificateFilters;
  onChange: (filters: CertificateFilters) => void;
}

const statuses: CertificateStatus[] = [
  'New',
  'Pending',
  'Under Review',
  'Done',
];

export function RequestsFilters({
  filters,
  onChange,
}: RequestsFiltersProps) {
  const hasActiveFilters = Boolean(
    filters.referenceNo || filters.address || filters.status,
  );

  return (
    <div className={styles.filters}>
      <TextField
        label="Reference No."
        value={filters.referenceNo}
        onChange={(event) =>
          onChange({
            ...filters,
            referenceNo: event.target.value,
          })
        }
        slotProps={{
          htmlInput: {
            inputMode: 'numeric',
          },
        }}
      />

      <TextField
        label="Address to"
        value={filters.address}
        placeholder="Search address..."
        onChange={(event) =>
          onChange({
            ...filters,
            address: event.target.value,
          })
        }
      />

      <TextField
        select
        label="Status"
        value={filters.status}
        onChange={(event) =>
          onChange({
            ...filters,
            status: event.target.value as CertificateFilters['status'],
          })
        }
        slotProps={{
          inputLabel: {
            shrink: true,
          },
          select: {
            displayEmpty: true,
          },
        }}
      >
        <MenuItem value="">All statuses</MenuItem>

        {statuses.map((status) => (
          <MenuItem key={status} value={status}>
            {status}
          </MenuItem>
        ))}
      </TextField>

      <Button
        className={styles.clearButton}
        disabled={!hasActiveFilters}
        onClick={() => onChange(defaultFilters)}
      >
        Clear filters
      </Button>
    </div>
  );
}