'use client';

import { assetsService } from '@/lib/services/assets.service';
import { useEffect, useState } from 'react';
import type { Asset } from '@/lib/types/assets.types';
import { DEFAULT_THUMBNAILS } from '@/lib/constants/assets.constants';
import { useRouter } from 'next/navigation';

export default function AssetDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const [asset, setAsset] = useState<Asset>();
  const [errorMessage, setErrorMessage] = useState<string>();
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const goBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push('/assets');
    }
  };

  useEffect(() => {
    const fetchAsset = async () => {
      try {
        setAsset(await assetsService.getById(params.id));
      } catch {
        setErrorMessage('Asset not found');
      } finally {
        setIsLoading(false);
      }
    };
    fetchAsset();
  }, [params.id]);

  useEffect(() => {
    if (asset) document.title = `${asset.title} — Solid Realm`;
  }, [asset]);

  if (isLoading) {
    return <main>Loading...</main>;
  }

  if (errorMessage || !asset) {
    return <main>{errorMessage || 'Asset not found'}</main>;
  }
  return (
    <main className="page-container">
      <div className="mx-auto max-w-4xl space-y-6">
        <button type="button" className="link-primary" onClick={goBack}>
          ← Back
        </button>
        <h1 className="heading-primary">{asset.title}</h1>
        <p className="label-base">{asset.type}</p>
        {asset.fileUrl && (
          <div className="relative flex aspect-video w-full items-end justify-center overflow-hidden bg-black">
            {asset.type === 'AUDIO' ? (
              <>
                <img
                  src={
                    asset.thumbnailUrl ?? DEFAULT_THUMBNAILS.widescreen.AUDIO
                  }
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <audio
                  src={asset.fileUrl}
                  controls
                  className="relative w-full px-6 pb-6"
                />
              </>
            ) : (
              <video
                src={asset.fileUrl}
                poster={asset.thumbnailUrl ?? undefined}
                controls
                className="h-full w-full object-contain"
              />
            )}
          </div>
        )}

        {asset.price !== null && (
          <p className="text-subtitle">{asset.price} €</p>
        )}
      </div>
    </main>
  );
}
