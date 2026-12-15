import { apiRequest } from './client';

import type {
  CertificateRequest,
  CreateCertificateRequest,
  CreateCertificateResponse,
} from '../types/certificate';

export function getCertificates(signal?: AbortSignal) {
  return apiRequest<CertificateRequest[]>('/request-list', {
    signal,
  });
}

export async function createCertificate(
  data: CreateCertificateRequest,
): Promise<CreateCertificateResponse> {
  const response = await apiRequest<CreateCertificateResponse>(
    '/request-certificate',
    {
      method: 'POST',
      body: JSON.stringify(data),
    },
  );

  if (response.responce !== 'Ok') {
    throw new Error('Certificate request was unsuccessful.');
  }

  return response;
}