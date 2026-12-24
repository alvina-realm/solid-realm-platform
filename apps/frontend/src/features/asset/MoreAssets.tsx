import AssetGrid from '@/components/AssetGrid';
import { serverApi } from '@/lib/api/serverApi';

const MORE_ASSETS_COUNT = 6;

interface MoreAssetsProps {
  currentAssetId: string;
}

export default async function MoreAssets({ currentAssetId }: MoreAssetsProps) {
  const { items } = await serverApi.fetchPublishedAssets({
    limit: MORE_ASSETS_COUNT + 1,
  });
  const otherAssets = items
    .filter((asset) => asset.id !== currentAssetId)
    .slice(0, MORE_ASSETS_COUNT);

  if (otherAssets.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="more-assets" className="mt-20">
      <h2 id="more-assets" className="label-base">
        More
      </h2>
      <div className="mt-6">
        <AssetGrid assets={otherAssets} />
      </div>
    </section>
  );
}
