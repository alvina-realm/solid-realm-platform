import type { ASSET_TYPES } from '@/lib/constants/assets.constants';

export type AssetType = (typeof ASSET_TYPES)[number];
export type AssetStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type UploadKind = 'MEDIA' | 'THUMBNAIL';
export type ThumbnailFormat = 'square' | 'widescreen';

export interface Asset {
  artist: string | null;
  createdAt: string;
  creatorId: string;
  description: string | null;
  genre: string[] | null;
  id: string;
  label: string | null;
  price: number | null;
  publishedAt: string | null;
  status: AssetStatus;
  style: string[] | null;
  technicalSpecs: Record<string, unknown> | null;
  title: string;
  type: AssetType;
  fileUrl: string | null;
  fileKey: string | null;
  thumbnailUrl: string | null;
  thumbnailKey: string | null;
}

export interface PaginatedAssets {
  items: Asset[];
  total: number;
  page: number;
  limit: number;
}

export interface CreateAssetPayload {
  title: string;
  type: AssetType;
  fileKey: string;
  thumbnailKey?: string;
  artist?: string;
  description?: string;
  genre?: string[];
  style?: string[];
  label?: string;
  price?: number;
}
