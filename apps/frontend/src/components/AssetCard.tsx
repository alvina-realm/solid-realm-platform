import Link from 'next/link';
import {
  ASSET_TYPE_LABELS,
  DEFAULT_THUMBNAILS,
} from '@/lib/constants/assets.constants';
import type { Asset } from '@/lib/types/assets.types';

interface AssetCardProps {
  asset: Asset;
}

export default function AssetCard({ asset }: AssetCardProps) {
  return (
    <Link href={`/assets/${asset.id}`} className="group block">
      <div className="aspect-video w-full overflow-hidden bg-[var(--color-surface)]">
        <img
          src={asset.thumbnailUrl ?? DEFAULT_THUMBNAILS[asset.type]}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <h3 className="heading-card">{asset.title}</h3>
      <p className="label-base">{ASSET_TYPE_LABELS[asset.type]}</p>
    </Link>
  );
}
