'use client';

import { useState } from 'react';
import Link from 'next/link';
import { assetsService } from '@/lib/services/assets.service';
import type { Asset } from '@/lib/types/assets.types';
import { getErrorMessage } from '@/lib/utils/getErrorMessage';

interface DashboardAssetListProps {
  assets: Asset[];
  onAssetUpdated: (asset: Asset) => void;
  onAssetDeleted: (id: string) => void;
  emptyMessage?: string;
}

export default function DashboardAssetList({
  assets,
  onAssetUpdated,
  onAssetDeleted,
  emptyMessage = 'No uploads yet.',
}: DashboardAssetListProps) {
  const [pendingAssetId, setPendingAssetId] = useState<string>();
  const [errorMessage, setErrorMessage] = useState<string>();

  const runAssetAction = async (id: string, action: () => Promise<void>) => {
    setPendingAssetId(id);
    setErrorMessage(undefined);
    try {
      await action();
    } catch (error) {
      setErrorMessage(
        getErrorMessage(error, 'Action failed. Please try again.'),
      );
    } finally {
      setPendingAssetId(undefined);
    }
  };

  const togglePublication = (asset: Asset) =>
    runAssetAction(asset.id, async () => {
      const updated =
        asset.status === 'PUBLISHED'
          ? await assetsService.unpublish(asset.id)
          : await assetsService.publish(asset.id);
      onAssetUpdated(updated);
    });

  const deleteAsset = (asset: Asset) => {
    if (!window.confirm(`Delete "${asset.title}"? This cannot be undone.`)) {
      return;
    }
    runAssetAction(asset.id, async () => {
      await assetsService.remove(asset.id);
      onAssetDeleted(asset.id);
    });
  };

  if (assets.length === 0) {
    return <p className="text-subtitle">{emptyMessage}</p>;
  }

  return (
    <div>
      {errorMessage && <p className="error-message">{errorMessage}</p>}
      <ul>
        {assets.map((asset) => {
          const isPublished = asset.status === 'PUBLISHED';
          const isPending = pendingAssetId === asset.id;
          const hasFile = Boolean(asset.fileUrl);

          return (
            <li
              key={asset.id}
              className="flex flex-wrap items-center justify-between gap-4 border-b py-4"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <div>
                <p>{asset.title}</p>
                <p className="text-subtitle">
                  {asset.type} · {asset.status}
                  {!hasFile && ' · no file'}
                </p>
              </div>
              <div className="flex gap-3">
                <Link href={`/assets/${asset.id}`} className="btn-base">
                  View
                </Link>
                <button
                  className="btn-base disabled:cursor-not-allowed disabled:opacity-40"
                  onClick={() => togglePublication(asset)}
                  disabled={isPending || (!isPublished && !hasFile)}
                  title={
                    !isPublished && !hasFile
                      ? 'Attach a file before publishing'
                      : undefined
                  }
                >
                  {isPublished ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  className="btn-base disabled:cursor-not-allowed disabled:opacity-40"
                  onClick={() => deleteAsset(asset)}
                  disabled={isPending}
                >
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
