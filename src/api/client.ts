const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

function getRequestUrl(endpoint: string): URL {
  if (import.meta.env.PROD) {
    return new URL(`/api${endpoint}`, window.location.origin);
  }

  if (!BASE_URL || !API_KEY) {
    throw new Error('API configuration is missing.');
  }

  const url = new URL(endpoint, BASE_URL);

  url.searchParams.set('subscription-key', API_KEY);

  return url;
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const url = getRequestUrl(endpoint);

  const headers = new Headers(options.headers);

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}).`);
  }

  return response.json();
}