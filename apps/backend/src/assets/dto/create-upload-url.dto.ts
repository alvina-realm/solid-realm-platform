import { IsIn } from 'class-validator';
import { ALLOWED_UPLOAD_CONTENT_TYPES } from '../assets.constants';

export class CreateUploadUrlDto {
  @IsIn(ALLOWED_UPLOAD_CONTENT_TYPES, {
    message: 'Unsupported file type',
  })
  contentType: string;
}
