import Link from 'next/link';
import AssetGrid from '@/components/AssetGrid';
import { serverApi } from '@/lib/api/serverApi';
import CatalogPagination from './CatalogPagination';
import {
  CATALOG_PAGE_SIZE,
  type CatalogSearch,
  buildCatalogHref,
  getCatalogThumbnailFormat,
} from './catalogSearch';

interface CatalogResultsProps {
  search: CatalogSearch;
}

export default async function CatalogResults({ search }: CatalogResultsProps) {
  const { items, total } = await serverApi.fetchPublishedAssets({
    page: search.page,
    limit: CATALOG_PAGE_SIZE,
    type: search.type,
  });
  const totalPages = Math.ceil(total / CATALOG_PAGE_SIZE);

  if (items.length === 0 && search.page > 1) {
    return (
      <p className="text-subtitle">
        This page does not exist.{' '}
        <Link
          href={buildCatalogHref({ type: search.type })}
          className="underline"
        >
          Back to the first page
        </Link>
      </p>
    );
  }

  return (
    <>
      <AssetGrid
        assets={items}
        format={getCatalogThumbnailFormat(search.type)}
      />
      <CatalogPagination search={search} totalPages={totalPages} />
    </>
  );
}
