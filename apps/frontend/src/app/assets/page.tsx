'use client';

import { useEffect, useState } from 'react';
import { Asset, AssetType } from '@/lib/types/assets.types';
import { assetsService } from '@/lib/services/assets.service';
import AssetFilters from '@/components/AssetFilters';
import AssetGrid from '@/components/AssetGrid';

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [selectedType, setSelectedType] = useState<AssetType | undefined>(
    undefined,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string>();

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const result = await assetsService.getAll(selectedType);
        setAssets(result.items);
      } catch {
        setErrorMessage('Unable to load the catalog. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAssets();
  }, [selectedType]);

  if (isLoading) {
    return (
      <main className="page-container">
        <p className="text-subtitle">Loading...</p>
      </main>
    );
  }

  return (
    <main className="page-container">
      <div className="mt-8">
        <AssetFilters selected={selectedType} onSelect={setSelectedType} />
      </div>

      <div className="mt-8">
        {errorMessage ? (
          <p className="text-subtitle">{errorMessage}</p>
        ) : (
          <AssetGrid assets={assets} />
        )}
      </div>
    </main>
  );
}
