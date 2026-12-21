export const ASSET_TYPES = ['AUDIO', 'VIDEO'] as const;

export const ASSET_TYPE_LABELS = {
  AUDIO: 'Audio',
  VIDEO: 'Video',
} as const satisfies Record<(typeof ASSET_TYPES)[number], string>;

export const ALLOWED_UPLOAD_EXTENSIONS = [
  'mp3',
  'm4a',
  'wav',
  'ogg',
  'mp4',
  'webm',
] as const;

export const UPLOAD_ACCEPT_ATTRIBUTE = ALLOWED_UPLOAD_EXTENSIONS.map(
  (extension) => `.${extension}`,
).join(',');

export const UNSUPPORTED_FORMAT_MESSAGE = `Unsupported format. Use ${ALLOWED_UPLOAD_EXTENSIONS.map(
  (extension) => extension.toUpperCase(),
).join(', ')}.`;

export const hasAllowedUploadExtension = (fileName: string): boolean => {
  const extension = fileName.split('.').pop()?.toLowerCase();
  return ALLOWED_UPLOAD_EXTENSIONS.some((allowed) => allowed === extension);
};
