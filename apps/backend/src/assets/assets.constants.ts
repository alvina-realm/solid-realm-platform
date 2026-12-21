export const UPLOAD_KINDS = ['MEDIA', 'THUMBNAIL'] as const;

export type UploadKind = (typeof UPLOAD_KINDS)[number];

export const ALLOWED_CONTENT_TYPES: Record<UploadKind, readonly string[]> = {
  MEDIA: [
    'audio/mpeg',
    'audio/mp4',
    'audio/x-m4a',
    'audio/wav',
    'audio/x-wav',
    'audio/wave',
    'audio/ogg',
    'audio/webm',
    'video/mp4',
    'video/webm',
  ],
  THUMBNAIL: ['image/jpeg', 'image/png', 'image/webp'],
};

export const THUMBNAIL_KEY_PREFIX = 'thumbnails/';

export const THUMBNAIL_KEY_PATTERN =
  /^thumbnails\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
