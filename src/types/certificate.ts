export const certificateStatuses = [
  'New',
  'Pending',
  'Under Review',
  'Done',
] as const;

export type CertificateStatus = typeof certificateStatuses[number];

export interface CertificateRequest {
  reference_no: number;
  address_to: string;
  purpose: string;
  issued_on: string;
  status: CertificateStatus;
}

export interface CreateCertificateRequest {
  address_to: string;
  purpose: string;
  issued_on: string;
  employee_id: string;
}

export interface CreateCertificateResponse {
  responce: string;
}