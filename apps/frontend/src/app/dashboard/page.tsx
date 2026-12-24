'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { assetsService } from '@/lib/services/assets.service';
import { Asset } from '@/lib/types/assets.types';
import AssetUploadForm from '@/components/AssetUploadForm';
import DashboardAssetList from '@/features/dashboard/DashboardAssetList';
import { ButtonLink } from '@/components/ui/Button';

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const [assets, setAssets] = useState<Asset[]>([]);
  const router = useRouter();

  const refreshAssets = useCallback(async () => {
    const result = await assetsService.getMine();
    setAssets(result.items);
  }, []);

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace('/login');
      return;
    }
    refreshAssets();
  }, [isLoading, user, router, refreshAssets]);

  if (isLoading) {
    return (
      <main className="page-container">
        <div className="text-center">
          <p className="text-subtitle">Loading...</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return null;
  }

  const handleAssetUpdated = (updated: Asset) =>
    setAssets((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));

  const handleAssetDeleted = (id: string) =>
    setAssets((prev) => prev.filter((a) => a.id !== id));

  return (
    <main className="page-container">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-primary">Dashboard</h1>
          <p className="text-subtitle">Welcome, {user.email}</p>
        </div>
        <div className="flex gap-3">
          <ButtonLink href="#upload">Upload</ButtonLink>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="label-base">Your uploads</h2>
        <div className="mt-4">
          <DashboardAssetList
            assets={assets}
            onAssetUpdated={handleAssetUpdated}
            onAssetDeleted={handleAssetDeleted}
            emptyMessage="No uploads yet."
          />
        </div>
        <div id="upload" className="mt-16">
          <AssetUploadForm onCreated={refreshAssets} />
        </div>
      </div>
    </main>
  );
}
