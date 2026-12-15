import { useMemo, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Paper } from '@mui/material';

import type { CertificateRequest } from '../../../types/certificate';

import { columns } from '../columns';
import {
  defaultFilters,
  filterCertificates,
  type CertificateFilters,
} from '../filters';

import { RequestsFilters } from './RequestsFilters';

import styles from './RequestsTable.module.css';

interface RequestsTableProps {
  requests: CertificateRequest[];
  isLoading: boolean;
}

export function RequestsTable({
  requests,
  isLoading,
}: RequestsTableProps) {
  const [filters, setFilters] =
    useState<CertificateFilters>(defaultFilters);

  const rows = useMemo(
    () =>
      requests.map((request, index) => ({
        ...request,
        id: `${request.reference_no}-${index}`,
      })),
    [requests],
  );

  const filteredRows = useMemo(
    () => filterCertificates(rows, filters),
    [rows, filters],
  );

  return (
    <Paper variant="outlined" className={styles.container}>
      <RequestsFilters
        filters={filters}
        onChange={setFilters}
      />

      <DataGrid
        rows={filteredRows}
        columns={columns}
        loading={isLoading}
        disableRowSelectionOnClick
        disableColumnMenu
        disableColumnFilter
        disableColumnResize
        pageSizeOptions={[10, 25, 50]}
        initialState={{
          pagination: {
            paginationModel: {
              page: 0,
              pageSize: 10,
            },
          },
        }}
        localeText={{
          noRowsLabel: requests.length
            ? 'No matching requests. Try adjusting your filters.'
            : 'No certificate requests found.',
        }}
      />
    </Paper>
  );
}