import { isAssetType } from '@/lib/constants/assets.constants';
import type { AssetType, ThumbnailFormat } from '@/lib/types/assets.types';

export const CATALOG_PATH = '/assets';
export const CATALOG_PAGE_SIZE = 24;

export interface CatalogSearch {
  type?: AssetType;
  page: number;
}

export type SearchParams = Record<string, string | string[] | undefined>;

const firstValue = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

const parsePage = (value: string | undefined): number => {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
};

export const parseCatalogSearch = (
  searchParams: SearchParams,
): CatalogSearch => {
  const type = firstValue(searchParams.type);
  return {
    type: isAssetType(type) ? type : undefined,
    page: parsePage(firstValue(searchParams.page)),
  };
};

export const getCatalogThumbnailFormat = (
  type: AssetType | undefined,
): ThumbnailFormat => (type === 'VIDEO' ? 'widescreen' : 'square');

export const buildCatalogHref = ({
  type,
  page = 1,
}: Partial<CatalogSearch>): string => {
  const params = new URLSearchParams();
  if (type) {
    params.set('type', type);
  }
  if (page > 1) {
    params.set('page', String(page));
  }
  const query = params.toString();
  return query ? `${CATALOG_PATH}?${query}` : CATALOG_PATH;
};
