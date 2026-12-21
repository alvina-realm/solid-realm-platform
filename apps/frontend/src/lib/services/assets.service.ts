import apiClient from '@/lib/utils/apiClient';
import { API_ENDPOINTS } from '@/lib/constants/api.constants';
import type {
  Asset,
  AssetType,
  CreateAssetPayload,
  PaginatedAssets,
  UploadKind,
} from '@/lib/types/assets.types';

export const assetsService = {
  async getAll(type?: AssetType): Promise<PaginatedAssets> {
    const response = await apiClient.get<PaginatedAssets>(
      API_ENDPOINTS.ASSETS.BASE,
      { params: type ? { type } : {} },
    );
    return response.data;
  },

  async getById(id: string): Promise<Asset> {
    const response = await apiClient.get<Asset>(API_ENDPOINTS.ASSETS.BY_ID(id));
    return response.data;
  },

  async getMine(): Promise<PaginatedAssets> {
    const response = await apiClient.get<PaginatedAssets>(
      API_ENDPOINTS.ASSETS.MINE,
    );
    return response.data;
  },

  async getUploadUrl(
    contentType: string,
    kind: UploadKind,
  ): Promise<{ uploadUrl: string; fileKey: string }> {
    const response = await apiClient.post(API_ENDPOINTS.ASSETS.UPLOAD_URL, {
      contentType,
      kind,
    });
    return response.data;
  },

  async uploadFile(uploadUrl: string, file: File): Promise<void> {
    const response = await fetch(uploadUrl, {
      method: 'PUT',
      body: file,
      headers: { 'Content-Type': file.type },
    });
    if (!response.ok) {
      throw new Error('Upload to storage failed');
    }
  },

  async uploadToStorage(file: File, kind: UploadKind): Promise<string> {
    const { uploadUrl, fileKey } = await assetsService.getUploadUrl(
      file.type,
      kind,
    );
    await assetsService.uploadFile(uploadUrl, file);
    return fileKey;
  },

  async createAsset(data: CreateAssetPayload): Promise<Asset> {
    const response = await apiClient.post(API_ENDPOINTS.ASSETS.BASE, data);
    return response.data;
  },

  async publish(id: string): Promise<Asset> {
    const response = await apiClient.post<Asset>(
      API_ENDPOINTS.ASSETS.PUBLISH(id),
    );
    return response.data;
  },

  async unpublish(id: string): Promise<Asset> {
    const response = await apiClient.post<Asset>(
      API_ENDPOINTS.ASSETS.UNPUBLISH(id),
    );
    return response.data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.ASSETS.BY_ID(id));
  },
};
