import { API_ENDPOINTS } from '@/lib/constants/api.constants';
import type {
  Asset,
  AssetType,
  PaginatedAssets,
} from '@/lib/types/assets.types';
import type { RegistrationStatus } from '@/lib/types/auth.types';

export const PUBLIC_DATA_REVALIDATE_SECONDS = 30;

export class ApiRequestError extends Error {
  constructor(
    readonly status: number,
    path: string,
  ) {
    super(`API request to ${path} failed with status ${status}`);
    this.name = 'ApiRequestError';
  }
}

type QueryValue = string | number | undefined;

const fetchJson = async <T>(
  path: string,
  query: Record<string, QueryValue> = {},
  init: RequestInit = { next: { revalidate: PUBLIC_DATA_REVALIDATE_SECONDS } },
): Promise<T> => {
  const url = new URL(`${process.env.NEXT_PUBLIC_API_URL}${path}`);
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  });

  const response = await fetch(url, init);
  if (!response.ok) {
    throw new ApiRequestError(response.status, path);
  }
  return response.json() as Promise<T>;
};

export interface PublishedAssetsQuery {
  page?: number;
  limit?: number;
  type?: AssetType;
}

export const serverApi = {
  fetchPublishedAssets: ({ page, limit, type }: PublishedAssetsQuery = {}) =>
    fetchJson<PaginatedAssets>(API_ENDPOINTS.ASSETS.BASE, {
      page,
      limit,
      type,
    }),

  // Not cached: an unpublished asset must disappear at once.
  fetchAsset: (id: string) =>
    fetchJson<Asset>(API_ENDPOINTS.ASSETS.BY_ID(id), {}, { cache: 'no-store' }),

  fetchRegistrationStatus: () =>
    fetchJson<RegistrationStatus>(API_ENDPOINTS.AUTH.REGISTRATION),
};
