'use client';

import { useState } from 'react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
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
  const [assetToDelete, setAssetToDelete] = useState<Asset>();
  const { showToast } = useToast();

  const runAssetAction = async (id: string, action: () => Promise<string>) => {
    setPendingAssetId(id);
    try {
      showToast(await action());
    } catch (error) {
      showToast(
        getErrorMessage(error, 'Action failed. Please try again.'),
        'error',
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
      return `"${updated.title}" ${
        updated.status === 'PUBLISHED' ? 'published' : 'unpublished'
      }`;
    });

  const deleteAsset = (asset: Asset) => {
    setAssetToDelete(undefined);
    runAssetAction(asset.id, async () => {
      await assetsService.remove(asset.id);
      onAssetDeleted(asset.id);
      return `"${asset.title}" deleted`;
    });
  };

  if (assets.length === 0) {
    return <p className="text-subtitle">{emptyMessage}</p>;
  }

  return (
    <>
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
                <ButtonLink href={`/assets/${asset.id}`}>View</ButtonLink>
                <Button
                  onClick={() => togglePublication(asset)}
                  disabled={isPending || (!isPublished && !hasFile)}
                  title={
                    !isPublished && !hasFile
                      ? 'Attach a file before publishing'
                      : undefined
                  }
                >
                  {isPublished ? 'Unpublish' : 'Publish'}
                </Button>
                <Button
                  onClick={() => setAssetToDelete(asset)}
                  disabled={isPending}
                >
                  Delete
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
      {assetToDelete && (
        <ConfirmDialog
          isOpen
          title="Delete this upload?"
          message={`"${assetToDelete.title}" will be removed. This cannot be undone.`}
          confirmLabel="Delete"
          onConfirm={() => deleteAsset(assetToDelete)}
          onCancel={() => setAssetToDelete(undefined)}
        />
      )}
    </>
  );
}
