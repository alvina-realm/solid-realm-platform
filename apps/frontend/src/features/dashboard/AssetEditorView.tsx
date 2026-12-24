'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { AssetDescription, AssetSummary } from '@/features/asset/AssetSummary';
import type { Asset } from '@/lib/types/assets.types';
import { DeleteAssetDialog, PublicationButton } from './AssetActions';
import { useAssetActions } from './useAssetActions';

interface AssetEditorViewProps {
  asset: Asset;
  onAssetUpdated: (asset: Asset) => void;
}

/** The owner's view of an asset, drafts included, with its actions. */
export default function AssetEditorView({
  asset,
  onAssetUpdated,
}: AssetEditorViewProps) {
  const router = useRouter();
  const {
    pendingAssetId,
    assetToDelete,
    togglePublication,
    requestDelete,
    cancelDelete,
    confirmDelete,
  } = useAssetActions({
    onAssetUpdated,
    onAssetDeleted: () => router.push('/dashboard'),
  });
  const isPending = pendingAssetId === asset.id;

  return (
    <main className="page-container">
      <div className="asset-editor__bar">
        <Link href="/dashboard" className="link-label">
          ← Dashboard
        </Link>
        <span className="status-badge">
          {asset.status === 'PUBLISHED' ? 'Published' : 'Draft'}
        </span>
      </div>
      <div className="asset-editor__actions">
        <PublicationButton
          asset={asset}
          isPending={isPending}
          onToggle={togglePublication}
        />
        <Button onClick={() => requestDelete(asset)} disabled={isPending}>
          Delete
        </Button>
      </div>
      <AssetSummary asset={asset} />
      <AssetDescription description={asset.description} />
      <DeleteAssetDialog
        asset={assetToDelete}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </main>
  );
}
