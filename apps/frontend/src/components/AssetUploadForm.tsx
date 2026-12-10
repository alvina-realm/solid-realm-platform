'use client';

import { AssetType } from '@/lib/types/assets.types';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { assetsService } from '@/lib/services/assets.service';
import {
  ASSET_TYPES,
  ASSET_TYPE_LABELS,
  UNSUPPORTED_FORMAT_MESSAGE,
  UPLOAD_ACCEPT_ATTRIBUTE,
  hasAllowedUploadExtension,
} from '@/lib/constants/assets.constants';
import { getErrorMessage } from '@/lib/utils/getErrorMessage';

interface AssetUploadFormData {
  title: string;
  type: AssetType;
}

interface AssetUploadFormProps {
  onCreated?: () => void | Promise<void>;
}

export default function AssetUploadForm({ onCreated }: AssetUploadFormProps) {
  const [file, setFile] = useState<File>();
  const [fileInputKey, setFileInputKey] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AssetUploadFormData>();

  const onSubmit = async (data: AssetUploadFormData) => {
    try {
      setIsLoading(true);
      setErrorMessage(undefined);

      if (!file) {
        setErrorMessage('Please select a file.');
        return;
      }

      const { uploadUrl, fileKey } = await assetsService.getUploadUrl(
        file.type,
      );

      await assetsService.uploadFile(uploadUrl, file);

      const asset = await assetsService.createAsset({
        title: data.title,
        type: data.type,
        fileKey,
      });

      if (onCreated) {
        await onCreated();
        reset();
        setFile(undefined);
        setFileInputKey((k) => k + 1);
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

        <input
          key={fileInputKey}
          type="file"
          accept={UPLOAD_ACCEPT_ATTRIBUTE}
          onChange={(e) => {
            const selectedFile = e.target.files?.[0];
            if (selectedFile && !hasAllowedUploadExtension(selectedFile.name)) {
              setErrorMessage(UNSUPPORTED_FORMAT_MESSAGE);
              setFile(undefined);
              e.target.value = '';
              return;
            }
            setErrorMessage(undefined);
            setFile(selectedFile);
          }}
        />

        <button className="btn-primary" disabled={isLoading} type="submit">
          {isLoading ? 'Uploading...' : 'Upload'}
        </button>
      </form>
    </div>
  );
}
