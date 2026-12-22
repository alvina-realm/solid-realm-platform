import type { ThumbnailFormat } from '@/lib/types/assets.types';

export const ASSET_TYPES = ['AUDIO', 'VIDEO'] as const;

export const ASSET_TYPE_LABELS = {
  AUDIO: 'Audio',
  VIDEO: 'Video',
} as const satisfies Record<(typeof ASSET_TYPES)[number], string>;

export const MEDIA_UPLOAD_EXTENSIONS = [
  'mp3',
  'm4a',
  'wav',
  'ogg',
  'mp4',
  'webm',
] as const;

export const THUMBNAIL_UPLOAD_EXTENSIONS = [
  'jpg',
  'jpeg',
  'png',
  'webp',
] as const;

export const toAcceptAttribute = (extensions: readonly string[]): string =>
  extensions.map((extension) => `.${extension}`).join(',');

export const toUnsupportedFormatMessage = (
  extensions: readonly string[],
): string =>
  `Unsupported format. Use ${extensions
    .map((extension) => extension.toUpperCase())
    .join(', ')}.`;

export const hasAllowedExtension = (
  fileName: string,
  extensions: readonly string[],
): boolean => {
  const extension = fileName.split('.').pop()?.toLowerCase();
  return extension !== undefined && extensions.includes(extension);
};

export const DEFAULT_THUMBNAILS = {
  square: {
    AUDIO: '/thumbnails/default-audio-square.svg',
    VIDEO: '/thumbnails/default-video-square.svg',
  },
  widescreen: {
    AUDIO: '/thumbnails/default-audio-widescreen.svg',
    VIDEO: '/thumbnails/default-video-widescreen.svg',
  },
} as const satisfies Record<
  ThumbnailFormat,
  Record<(typeof ASSET_TYPES)[number], string>
>;

export const THUMBNAIL_ASPECT_CLASSES = {
  square: 'aspect-square',
  widescreen: 'aspect-video',
} as const satisfies Record<ThumbnailFormat, string>;

export const isAssetType = (
  value: unknown,
): value is (typeof ASSET_TYPES)[number] =>
  typeof value === 'string' &&
  (ASSET_TYPES as readonly string[]).includes(value);
