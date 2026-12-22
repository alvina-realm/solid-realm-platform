import Image from 'next/image';
import Link from 'next/link';
import {
  ASSET_TYPE_LABELS,
  DEFAULT_THUMBNAILS,
  THUMBNAIL_ASPECT_CLASSES,
} from '@/lib/constants/assets.constants';
import type { Asset, ThumbnailFormat } from '@/lib/types/assets.types';

export const ASSET_GRID_IMAGE_SIZES =
  '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw';

interface AssetCardProps {
  asset: Asset;
  format: ThumbnailFormat;
}

export default function AssetCard({ asset, format }: AssetCardProps) {
  return (
    <Link href={`/assets/${asset.id}`} className="group block">
      <div
        className={`relative w-full overflow-hidden bg-[var(--color-surface)] ${THUMBNAIL_ASPECT_CLASSES[format]}`}
      >
        <Image
          src={asset.thumbnailUrl ?? DEFAULT_THUMBNAILS[format][asset.type]}
          alt=""
          fill
          sizes={ASSET_GRID_IMAGE_SIZES}
          className="object-cover object-[center_35%] transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="heading-card">{asset.title}</h3>
      <p className="label-base">{ASSET_TYPE_LABELS[asset.type]}</p>
    </Link>
  );
}
