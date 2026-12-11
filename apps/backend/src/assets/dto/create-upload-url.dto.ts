import { IsIn, IsOptional, IsString } from 'class-validator';
import { UPLOAD_KINDS, type UploadKind } from '../assets.constants';

export class CreateUploadUrlDto {
  @IsString()
  contentType: string;

  @IsIn(UPLOAD_KINDS)
  @IsOptional()
  kind: UploadKind = 'MEDIA';
}
