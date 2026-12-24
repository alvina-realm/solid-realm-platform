import { ApiRequestError, serverApi } from '@/lib/api/serverApi';
import type { Asset } from '@/lib/types/assets.types';

const MISSING_ASSET_STATUSES = [400, 404];

export const getPublishedAsset = async (
  id: string,
): Promise<Asset | undefined> => {
  try {
    return await serverApi.fetchAsset(id);
  } catch (error) {
    if (
      error instanceof ApiRequestError &&
      MISSING_ASSET_STATUSES.includes(error.status)
    ) {
      return undefined;
    }
    throw error;
  }
};
