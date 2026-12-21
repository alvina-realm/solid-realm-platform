import Link from 'next/link';
import {
  ASSET_TYPE_LABELS,
  DEFAULT_THUMBNAILS,
  THUMBNAIL_ASPECT_CLASSES,
} from '@/lib/constants/assets.constants';
import type { Asset, ThumbnailFormat } from '@/lib/types/assets.types';

interface AssetCardProps {
  asset: Asset;
  format: ThumbnailFormat;
}

export default function AssetCard({ asset, format }: AssetCardProps) {
  return (
    <Link href={`/assets/${asset.id}`} className="group block">
      <div
        className={`w-full overflow-hidden bg-[var(--color-surface)] ${THUMBNAIL_ASPECT_CLASSES[format]}`}
      >
        <img
          src={asset.thumbnailUrl ?? DEFAULT_THUMBNAILS[format][asset.type]}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-[center_35%] transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="heading-card">{asset.title}</h3>
      <p className="label-base">{ASSET_TYPE_LABELS[asset.type]}</p>
    </Link>
  );
}
