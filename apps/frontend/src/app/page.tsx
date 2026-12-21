import Link from 'next/link';
import { Suspense } from 'react';
import AssetGrid from '@/components/AssetGrid';
import AssetGridSkeleton from '@/components/AssetGridSkeleton';
import { CATALOG_PATH } from '@/features/catalog/catalogSearch';
import { serverApi } from '@/lib/api/serverApi';

export const dynamic = 'force-dynamic';

const LATEST_ASSETS_COUNT = 6;

async function LatestAssets() {
  const { items, total } = await serverApi.fetchPublishedAssets({
    limit: LATEST_ASSETS_COUNT,
  });

  return (
    <>
      <AssetGrid assets={items} />
      {total > items.length && (
        <Link
          href={CATALOG_PATH}
          className="label-base mt-10 inline-block transition-colors hover:text-[var(--color-text)]"
        >
          See all
        </Link>
      )}
    </>
  );
}

export default function HomePage() {
  return (
    <main className="page-container">
      <h1 className="heading-display mt-12 text-center">Solid Realm</h1>
      <section aria-label="Latest releases" className="mt-12">
        <Suspense fallback={<AssetGridSkeleton count={LATEST_ASSETS_COUNT} />}>
          <LatestAssets />
        </Suspense>
      </section>
    </main>
  );
}
