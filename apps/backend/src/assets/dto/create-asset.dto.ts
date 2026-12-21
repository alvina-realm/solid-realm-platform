import {
  IsArray,
  IsString,
  IsOptional,
  IsNumber,
  IsEnum,
  IsUUID,
  Matches,
} from 'class-validator';

import { AssetType } from '../asset.entity';
import { THUMBNAIL_KEY_PATTERN } from '../assets.constants';

export class CreateAssetDto {
  @IsString()
  @IsOptional()
  artist?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  genre?: string[];

  @IsString()
  @IsOptional()
  label?: string;

  @IsString()
  @IsOptional()
  title?: string;

  @IsNumber()
  @IsOptional()
  price?: number;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  style?: string[];

  @IsEnum(AssetType)
  type?: AssetType;

  @IsUUID()
  @IsOptional()
  fileKey?: string;

  @Matches(THUMBNAIL_KEY_PATTERN, { message: 'Invalid thumbnail key' })
  @IsOptional()
  thumbnailKey?: string;
}
