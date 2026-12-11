import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { AssetsService } from './assets.service';
import { Asset } from './asset.entity';
import { CreateAssetDto } from './dto/create-asset.dto';
import { CreateUploadUrlDto } from './dto/create-upload-url.dto';
import { QueryAssetsDto } from './dto/query-assets.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../auth/guards/optional-jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../auth/auth.types';
import { StorageService } from '../storage/storage.service';
import {
  ALLOWED_CONTENT_TYPES,
  THUMBNAIL_KEY_PREFIX,
} from './assets.constants';

@Controller('assets')
export class AssetsController {
  constructor(
    private assetsService: AssetsService,
    private storageService: StorageService,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body() createAssetDto: CreateAssetDto,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<Asset> {
    return this.assetsService.create(createAssetDto, user.id);
  }

  @Post(':id/publish')
  @UseGuards(JwtAuthGuard)
  async publish(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<Asset> {
    return this.assetsService.publish(id, user.id);
  }

  @Post(':id/unpublish')
  @UseGuards(JwtAuthGuard)
  async unpublish(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<Asset> {
    return this.assetsService.unpublish(id, user.id);
  }

  @Get()
  async findAll(@Query() query: QueryAssetsDto) {
    return this.assetsService.findAll(query.page, query.limit, query.type);
  }

  @Get('mine')
  @UseGuards(JwtAuthGuard)
  async findMine(
    @CurrentUser() user: AuthenticatedUser,
    @Query() query: QueryAssetsDto,
  ) {
    return this.assetsService.findByCreator(user.id, query.page, query.limit);
  }

  @Get(':id')
  @UseGuards(OptionalJwtAuthGuard)
  async findById(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser | undefined,
  ): Promise<Asset> {
    return this.assetsService.findVisibleById(id, user?.id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateAssetDto: UpdateAssetDto,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<Asset> {
    return this.assetsService.update(id, updateAssetDto, user.id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async deleteById(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<void> {
    return this.assetsService.deleteById(id, user.id);
  }

  @Post('upload-url')
  @UseGuards(JwtAuthGuard)
  async createUploadUrl(
    @Body() { contentType, kind }: CreateUploadUrlDto,
  ): Promise<{ uploadUrl: string; fileKey: string }> {
    if (!ALLOWED_CONTENT_TYPES[kind].includes(contentType)) {
      throw new BadRequestException('Unsupported file type');
    }

    const fileKey =
      kind === 'THUMBNAIL'
        ? `${THUMBNAIL_KEY_PREFIX}${randomUUID()}`
        : randomUUID();
    const uploadUrl = await this.storageService.getPresignedUploadUrl(
      fileKey,
      contentType,
    );
    return { uploadUrl, fileKey };
  }
}
