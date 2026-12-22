'use client';

import { useRouter } from 'next/navigation';
import { useState, type ChangeEvent } from 'react';
import { useForm } from 'react-hook-form';
import { assetsService } from '@/lib/services/assets.service';
import {
  ASSET_TYPES,
  ASSET_TYPE_LABELS,
  MEDIA_UPLOAD_EXTENSIONS,
  THUMBNAIL_UPLOAD_EXTENSIONS,
  hasAllowedExtension,
  toAcceptAttribute,
  toUnsupportedFormatMessage,
} from '@/lib/constants/assets.constants';
import type { AssetType } from '@/lib/types/assets.types';
import { getErrorMessage } from '@/lib/utils/getErrorMessage';
import { Button } from '@/components/ui/Button';

interface AssetUploadFormData {
  title: string;
  type: AssetType;
}

interface AssetUploadFormProps {
  onCreated?: () => void | Promise<void>;
}

export default function AssetUploadForm({ onCreated }: AssetUploadFormProps) {
  const [mediaFile, setMediaFile] = useState<File>();
  const [coverFile, setCoverFile] = useState<File>();
  const [fileInputsKey, setFileInputsKey] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AssetUploadFormData>();

  const selectFile =
    (extensions: readonly string[], setFile: (file?: File) => void) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const selectedFile = event.target.files?.[0];

      if (selectedFile && !hasAllowedExtension(selectedFile.name, extensions)) {
        setErrorMessage(toUnsupportedFormatMessage(extensions));
        setFile(undefined);
        event.target.value = '';
        return;
      }

      setErrorMessage(undefined);
      setFile(selectedFile);
    };

  const onSubmit = async (data: AssetUploadFormData) => {
    if (!mediaFile) {
      setErrorMessage('Please select a media file.');
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage(undefined);

      const [fileKey, thumbnailKey] = await Promise.all([
        assetsService.uploadToStorage(mediaFile, 'MEDIA'),
        coverFile
          ? assetsService.uploadToStorage(coverFile, 'THUMBNAIL')
          : undefined,
      ]);

      const asset = await assetsService.createAsset({
        title: data.title,
        type: data.type,
        fileKey,
        thumbnailKey,
      });

      if (onCreated) {
        await onCreated();
        reset();
        setMediaFile(undefined);
        setCoverFile(undefined);
        setFileInputsKey((key) => key + 1);
      } else {
        router.push(`/assets/${asset.id}`);
      }
    } catch (error) {
      setErrorMessage(getErrorMessage(error, 'Upload failed'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card-container">
      <div className="text-center">
        <h2 className="heading-primary">Upload an item</h2>
      </div>

      <form className="form-spacing" onSubmit={handleSubmit(onSubmit)}>
        {errorMessage && (
          <div className="alert-error">
            <p className="alert-error-text">{errorMessage}</p>
          </div>
        )}

        <div>
          <label className="label-base" htmlFor="title">
            Title
          </label>
          <input
            autoComplete="off"
            className="input-base"
            id="title"
            placeholder="Title"
            type="text"
            {...register('title', { required: 'Title is required' })}
          />
          {errors.title && (
            <p className="error-message">{errors.title.message}</p>
          )}
        </div>

        <div>
          <label className="label-base" htmlFor="type">
            Type
          </label>
          <select
            className="input-base"
            id="type"
            {...register('type', { required: 'Type is required' })}
          >
            <option value="">Select type</option>
            {ASSET_TYPES.map((type) => (
              <option key={type} value={type}>
                {ASSET_TYPE_LABELS[type]}
              </option>
            ))}
          </select>
          {errors.type && (
            <p className="error-message">{errors.type.message}</p>
          )}
        </div>

        <div>
          <label className="label-base" htmlFor="media-file">
            Media file
          </label>
          <input
            key={`media-${fileInputsKey}`}
            id="media-file"
            type="file"
            accept={toAcceptAttribute(MEDIA_UPLOAD_EXTENSIONS)}
            onChange={selectFile(MEDIA_UPLOAD_EXTENSIONS, setMediaFile)}
          />
        </div>

        <div>
          <label className="label-base" htmlFor="cover-file">
            Cover image (optional)
          </label>
          <input
            key={`cover-${fileInputsKey}`}
            id="cover-file"
            type="file"
            accept={toAcceptAttribute(THUMBNAIL_UPLOAD_EXTENSIONS)}
            onChange={selectFile(THUMBNAIL_UPLOAD_EXTENSIONS, setCoverFile)}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          isFullWidth
          isLoading={isLoading}
          loadingLabel="Uploading..."
        >
          Upload
        </Button>
      </form>
    </div>
  );
}
