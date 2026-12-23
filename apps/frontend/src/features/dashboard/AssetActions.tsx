'use client';

import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/Modal';
import type { Asset } from '@/lib/types/assets.types';

interface PublicationButtonProps {
  asset: Asset;
  isPending: boolean;
  onToggle: (asset: Asset) => void;
}

export function PublicationButton({
  asset,
  isPending,
  onToggle,
}: PublicationButtonProps) {
  const isPublished = asset.status === 'PUBLISHED';
  const isMissingFile = !isPublished && !asset.fileUrl;

  return (
    <Button
      onClick={() => onToggle(asset)}
      disabled={isPending || isMissingFile}
      title={isMissingFile ? 'Attach a file before publishing' : undefined}
    >
      {isPublished ? 'Unpublish' : 'Publish'}
    </Button>
  );
}

interface DeleteAssetDialogProps {
  asset?: Asset;
  onConfirm: (asset: Asset) => void;
  onCancel: () => void;
}

export function DeleteAssetDialog({
  asset,
  onConfirm,
  onCancel,
}: DeleteAssetDialogProps) {
  if (!asset) return null;
  return (
    <ConfirmDialog
      isOpen
      title="Delete this upload?"
      message={`"${asset.title}" will be removed. This cannot be undone.`}
      confirmLabel="Delete"
      onConfirm={() => onConfirm(asset)}
      onCancel={onCancel}
    />
  );
}
