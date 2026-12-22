import { THUMBNAIL_ASPECT_CLASSES } from '@/lib/constants/assets.constants';
import type { ThumbnailFormat } from '@/lib/types/assets.types';

interface AssetGridSkeletonProps {
  count?: number;
  format?: ThumbnailFormat;
}

export default function AssetGridSkeleton({
  count = 6,
  format = 'square',
}: AssetGridSkeletonProps) {
  return (
    <div role="status" aria-label="Loading" className="asset-grid">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="animate-pulse">
          <div
            className={`w-full surface-placeholder ${THUMBNAIL_ASPECT_CLASSES[format]}`}
          />
          <div className="mt-3 h-5 w-2/3 surface-placeholder" />
          <div className="mt-2 h-3 w-1/4 surface-placeholder" />
        </div>
      ))}
    </div>
  );
}
