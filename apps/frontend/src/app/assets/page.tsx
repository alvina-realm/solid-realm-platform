import type { Metadata } from 'next';
import { Suspense } from 'react';
import AssetGridSkeleton from '@/components/AssetGridSkeleton';
import CatalogFilters from '@/features/catalog/CatalogFilters';
import CatalogResults from '@/features/catalog/CatalogResults';
import {
  type SearchParams,
  buildCatalogHref,
  getCatalogThumbnailFormat,
  parseCatalogSearch,
} from '@/features/catalog/catalogSearch';

export const metadata: Metadata = {
  title: 'Catalog | Solid Realm',
};

interface AssetsPageProps {
  searchParams: SearchParams;
}

export default function AssetsPage({ searchParams }: AssetsPageProps) {
  const search = parseCatalogSearch(searchParams);

  return (
    <main className="page-container">
      <h1 className="sr-only">Catalog</h1>
      <div className="mt-8">
        <CatalogFilters activeType={search.type} />
      </div>
      <div className="mt-8">
        <Suspense
          key={buildCatalogHref(search)}
          fallback={
            <AssetGridSkeleton
              format={getCatalogThumbnailFormat(search.type)}
            />
          }
        >
          <CatalogResults search={search} />
        </Suspense>
      </div>
    </main>
  );
}
