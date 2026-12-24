import { Suspense } from 'react';
import AssetGridSkeleton from '@/components/AssetGridSkeleton';
import BackButton from '@/components/BackButton';
import { CATALOG_PATH } from '@/features/catalog/catalogSearch';
import type { Asset } from '@/lib/types/assets.types';
import { AssetDescription, AssetSummary } from './AssetSummary';
import MoreAssets from './MoreAssets';

export default function AssetDetail({ asset }: { asset: Asset }) {
  return (
    <main className="page-container">
      <AssetSummary
        asset={asset}
        back={<BackButton fallbackHref={CATALOG_PATH} />}
      />
      <AssetDescription description={asset.description} />
      <Suspense fallback={<AssetGridSkeleton count={3} />}>
        <MoreAssets currentAssetId={asset.id} />
      </Suspense>
    </main>
  );
}
