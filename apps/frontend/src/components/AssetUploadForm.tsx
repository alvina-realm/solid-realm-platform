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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AssetUploadFormData>();

  const onSubmit = async (data: AssetUploadFormData) => {
    try {
      setLoading(true);
      setError(undefined);

      if (!file) {
        setError('Please select a file.');
        return;
      }

      const { uploadUrl, fileKey } = await assetsService.getUploadUrl(
        file.type,
      );

      await assetsService.uploadFileToR2(uploadUrl, file);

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
      setError(getErrorMessage(error, 'Upload failed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-container">
      <div className="text-center">
        <h2 className="heading-primary">Upload an item</h2>
      </div>

      <form className="form-spacing" onSubmit={handleSubmit(onSubmit)}>
        {error && (
          <div className="alert-error">
            <p className="alert-error-text">{error}</p>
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
            const selected = e.target.files?.[0];
            if (selected && !hasAllowedUploadExtension(selected.name)) {
              setError(UNSUPPORTED_FORMAT_MESSAGE);
              setFile(undefined);
              e.target.value = '';
              return;
            }
            setError(undefined);
            setFile(selected);
          }}
        />

        <button className="btn-primary" disabled={loading} type="submit">
          {loading ? 'Uploading...' : 'Upload'}
        </button>
      </form>
    </div>
  );
}
