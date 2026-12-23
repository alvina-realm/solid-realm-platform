import Image from 'next/image';
import { Suspense } from 'react';
import AssetGridSkeleton from '@/components/AssetGridSkeleton';
import BackButton from '@/components/BackButton';
import { CATALOG_PATH } from '@/features/catalog/catalogSearch';
import VideoLightbox from '@/features/player/VideoLightbox';
import MediaPlayer from '@/features/player/MediaPlayer';
import {
  ASSET_TYPE_LABELS,
  DEFAULT_THUMBNAILS,
} from '@/lib/constants/assets.constants';
import type { Asset } from '@/lib/types/assets.types';
import { cx } from '@/lib/utils/cx';
import MoreAssets from './MoreAssets';

interface AssetDetailProps {
  asset: Asset;
}

function VideoMedia({ asset }: AssetDetailProps) {
  if (!asset.fileUrl) {
    return <p className="text-subtitle">No file yet.</p>;
  }
  return (
    <VideoLightbox
      src={asset.fileUrl}
      title={asset.title}
      poster={asset.thumbnailUrl ?? undefined}
    />
  );
}

function AssetDescription({ description }: { description: string | null }) {
  if (!description) return null;
  return <p className="asset-description">{description}</p>;
}

function AudioMedia({ asset }: AssetDetailProps) {
  const cover = (
    <div className="asset-cover">
      <Image
        src={asset.thumbnailUrl ?? DEFAULT_THUMBNAILS.square.AUDIO}
        alt={`Cover of ${asset.title}`}
        fill
        priority
        sizes="(min-width: 768px) 60vw, 100vw"
        className="object-cover"
      />
    </div>
  );

  if (!asset.fileUrl) {
    return (
      <>
        {cover}
        <p className="text-subtitle py-4">No file yet.</p>
      </>
    );
  }
  return (
    <MediaPlayer
      type="AUDIO"
      src={asset.fileUrl}
      title={asset.title}
      artist={asset.artist}
      cover={cover}
    />
  );
}

function AssetSummary({ asset }: AssetDetailProps) {
  return (
    <div className="asset-detail">
      <div className="asset-detail__info">
        <div>
          <BackButton fallbackHref={CATALOG_PATH} />
        </div>
        <div>
          <p className="label-base">{ASSET_TYPE_LABELS[asset.type]}</p>
          <h1 className="heading-xl mt-4">{asset.title}</h1>
          <div className="mt-6">
            {asset.artist && <p>{asset.artist}</p>}
            {asset.price !== null && (
              <p className="text-subtitle">{asset.price} €</p>
            )}
          </div>
        </div>
      </div>
      <div
        className={cx(
          'asset-detail__media',
          asset.type === 'AUDIO' && 'asset-detail__media--square',
        )}
      >
        {asset.type === 'VIDEO' ? (
          <VideoMedia asset={asset} />
        ) : (
          <AudioMedia asset={asset} />
        )}
      </div>
    </div>
  );
}

export default function AssetDetail({ asset }: AssetDetailProps) {
  return (
    <main className="page-container">
      <AssetSummary asset={asset} />
      <AssetDescription description={asset.description} />
      <Suspense fallback={<AssetGridSkeleton count={3} />}>
        <MoreAssets currentAssetId={asset.id} />
      </Suspense>
    </main>
  );
}
