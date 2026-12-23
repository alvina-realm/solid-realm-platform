'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAxiosError } from 'axios';
import { useAuth } from '@/contexts/AuthContext';
import AssetEditorView from '@/features/dashboard/AssetEditorView';
import { assetsService } from '@/lib/services/assets.service';
import type { Asset } from '@/lib/types/assets.types';

// Rendered in the browser: drafts are only returned with the owner's token,
// which is kept in localStorage and never reaches the server.
export default function DashboardAssetPage({
  params,
}: {
  params: { id: string };
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [asset, setAsset] = useState<Asset>();
  const [isMissing, setIsMissing] = useState(false);
  const [loadError, setLoadError] = useState<unknown>();

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace('/login');
      return;
    }
    assetsService
      .getById(params.id)
      .then((found) =>
        found.creatorId === user.id ? setAsset(found) : setIsMissing(true),
      )
      .catch((error: unknown) => {
        const status = isAxiosError(error) ? error.response?.status : undefined;
        if (status === 400 || status === 404) {
          setIsMissing(true);
        } else {
          setLoadError(error);
        }
      });
  }, [isLoading, user, router, params.id]);

  if (loadError) {
    throw loadError;
  }

  if (isMissing) {
    return (
      <main className="page-container">
        <h1 className="heading-primary">Not found</h1>
      </main>
    );
  }

  if (!asset) {
    return (
      <main className="page-container">
        <p className="text-subtitle">Loading...</p>
      </main>
    );
  }

  return <AssetEditorView asset={asset} onAssetUpdated={setAsset} />;
}
