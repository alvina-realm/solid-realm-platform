import { Skeleton } from '@/components/ui/Skeleton';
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
        <div key={index}>
          <Skeleton className={`w-full ${THUMBNAIL_ASPECT_CLASSES[format]}`} />
          <Skeleton className="mt-3 h-5 w-2/3" />
          <Skeleton className="mt-2 h-3 w-1/4" />
        </div>
      ))}
    </div>
  );
}
