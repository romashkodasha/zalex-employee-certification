import type { GridColDef } from '@mui/x-data-grid';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

import { StatusChip } from '../../components/StatusChip/StatusChip';
import type { CertificateRequest } from '../../types/certificate';
import { getPlainText } from '../../utils/html';

dayjs.extend(customParseFormat);

export const columns: GridColDef<CertificateRequest>[] = [
  {
    field: 'reference_no',
    headerName: 'Reference No.',
    width: 140,
    sortable: false,
  },
  {
    field: 'address_to',
    headerName: 'Address to',
    flex: 1.5,
    minWidth: 200,
    sortable: false,
  },
  {
    field: 'purpose',
    headerName: 'Purpose',
    flex: 2,
    minWidth: 200,
    sortable: false,
    valueGetter: (_, row) => getPlainText(row.purpose),
  },
  {
    field: 'issued_on',
    headerName: 'Issued on',
    width: 150,
    type: 'date',
    sortable: true,

    valueGetter: (_, row) => {
      const date = dayjs(row.issued_on, 'M/D/YYYY', true);

      return date.isValid() ? date.toDate() : null;
    },

    valueFormatter: (value: Date | null) =>
      value ? dayjs(value).format('MM/DD/YYYY') : '—',
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 150,
    sortable: true,
    renderCell: ({ row }) => (
      <StatusChip status={row.status} />
    ),
  },
];