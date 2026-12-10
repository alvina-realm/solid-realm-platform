'use client';

import { useEffect, useState } from 'react';
import { assetsService } from '@/lib/services/assets.service';
import type { Asset } from '@/lib/types/assets.types';
import AssetGrid from '@/components/AssetGrid';

export default function HomePage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string>();

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const result = await assetsService.getAll();
        setAssets(result.items);
      } catch {
        setErrorMessage('Unable to load. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchAssets();
  }, []);

  return (
    <main className="page-container">
      <h1 className="heading-display mt-12 text-center">Solid Realm</h1>

      <div className="mt-12">
        {isLoading ? (
          <p className="text-subtitle">Loading...</p>
        ) : errorMessage ? (
          <p className="text-subtitle">{errorMessage}</p>
        ) : (
          <AssetGrid assets={assets} />
        )}
      </div>
    </main>
  );
}
