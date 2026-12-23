'use client';

import { Button, ButtonLink } from '@/components/ui/Button';
import { DeleteAssetDialog, PublicationButton } from './AssetActions';
import { useAssetActions } from './useAssetActions';
import type { Asset } from '@/lib/types/assets.types';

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
  const {
    pendingAssetId,
    assetToDelete,
    togglePublication,
    requestDelete,
    cancelDelete,
    confirmDelete,
  } = useAssetActions({ onAssetUpdated, onAssetDeleted });

  if (assets.length === 0) {
    return <p className="text-subtitle">{emptyMessage}</p>;
  }

  return (
    <>
      <ul>
        {assets.map((asset) => {
          const isPending = pendingAssetId === asset.id;
          const hasFile = Boolean(asset.fileUrl);

          return (
            <li key={asset.id} className="dashboard-row">
              <div>
                <p>{asset.title}</p>
                <p className="text-subtitle">
                  {asset.type} · {asset.status}
                  {!hasFile && ' · no file'}
                </p>
              </div>
              <div className="dashboard-row__actions">
                <ButtonLink href={`/dashboard/assets/${asset.id}`}>
                  View
                </ButtonLink>
                <PublicationButton
                  asset={asset}
                  isPending={isPending}
                  onToggle={togglePublication}
                />
                <Button onClick={() => requestDelete(asset)} disabled={isPending}>
                  Delete
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
      <DeleteAssetDialog
        asset={assetToDelete}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </>
  );
}
