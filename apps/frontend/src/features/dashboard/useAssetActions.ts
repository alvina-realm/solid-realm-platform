import { useState } from 'react';
import { useToast } from '@/components/ui/Toast';
import { assetsService } from '@/lib/services/assets.service';
import type { Asset } from '@/lib/types/assets.types';
import { getErrorMessage } from '@/lib/utils/getErrorMessage';

interface AssetActionsOptions {
  onAssetUpdated: (asset: Asset) => void;
  onAssetDeleted: (id: string) => void;
}

export const useAssetActions = ({
  onAssetUpdated,
  onAssetDeleted,
}: AssetActionsOptions) => {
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

  const confirmDelete = (asset: Asset) => {
    setAssetToDelete(undefined);
    runAssetAction(asset.id, async () => {
      await assetsService.remove(asset.id);
      onAssetDeleted(asset.id);
      return `"${asset.title}" deleted`;
    });
  };

  return {
    pendingAssetId,
    assetToDelete,
    togglePublication,
    requestDelete: setAssetToDelete,
    cancelDelete: () => setAssetToDelete(undefined),
    confirmDelete,
  };
};
