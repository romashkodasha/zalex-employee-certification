import type {
  CertificateRequest,
  CertificateStatus,
} from '../../types/certificate';

export interface CertificateFilters {
  referenceNo: string;
  address: string;
  status: CertificateStatus | '';
}

export const defaultFilters: CertificateFilters = {
  referenceNo: '',
  address: '',
  status: '',
};

export function filterCertificates<T extends CertificateRequest>(
  requests: T[],
  filters: CertificateFilters,
): T[] {
  const referenceNo = filters.referenceNo.trim();
  const addressWords = filters.address.toLowerCase().trim().split(/\s+/);

  return requests.filter((request) => {
    const matchesReference =
      !referenceNo ||
      String(request.reference_no) === referenceNo;

    const matchesAddress = addressWords.every((word) =>
      request.address_to.toLowerCase().includes(word),
    );

    const matchesStatus =
      !filters.status ||
      request.status === filters.status;

    return matchesReference && matchesAddress && matchesStatus;
  });
}