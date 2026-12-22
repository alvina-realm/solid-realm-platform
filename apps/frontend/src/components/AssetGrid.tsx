import type { Asset, ThumbnailFormat } from '@/lib/types/assets.types';
import AssetCard from './AssetCard';

interface AssetGridProps {
  assets: Asset[];
  format?: ThumbnailFormat;
  emptyMessage?: string;
}

export default function AssetGrid({
  assets,
  format = 'square',
  emptyMessage = 'No content yet.',
}: AssetGridProps) {
  if (assets.length === 0) {
    return <p className="text-subtitle">{emptyMessage}</p>;
  }
  return (
    <div className="asset-grid">
      {assets.map((asset) => (
        <AssetCard key={asset.id} asset={asset} format={format} />
      ))}
    </div>
  );
}
