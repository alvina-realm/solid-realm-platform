import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { Asset, AssetStatus, AssetType } from './asset.entity';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AssetsService {
  constructor(
    @InjectRepository(Asset)
    private assetsRepository: Repository<Asset>,
    private configService: ConfigService,
  ) {}

  async findAll(page = 1, limit = 20, type?: AssetType) {
    const where: FindOptionsWhere<Asset> = {
      status: AssetStatus.PUBLISHED,
    };

    if (type) {
      where.type = type;
    }

    const [items, total] = await this.assetsRepository.findAndCount({
      where,
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return { items, total, page, limit };
  }

  async findVisibleById(id: string, requesterId?: string): Promise<Asset> {
    const asset = await this.assetsRepository.findOne({ where: { id } });
    const isVisible =
      asset?.status === AssetStatus.PUBLISHED ||
      asset?.creatorId === requesterId;

    if (!asset || !isVisible) {
      throw new NotFoundException('Asset not found');
    }

    return asset;
  }

  async create(
    createAssetDto: CreateAssetDto,
    creatorId: string,
  ): Promise<Asset> {
    const asset = this.assetsRepository.create({
      ...createAssetDto,
      creatorId,
      fileUrl: this.toPublicUrl(createAssetDto.fileKey),
      thumbnailUrl: this.toPublicUrl(createAssetDto.thumbnailKey),
    });
    return this.assetsRepository.save(asset);
  }

  async publish(id: string, creatorId: string): Promise<Asset> {
    const asset = await this.findOwnedOrFail(id, creatorId);

    if (!asset.fileKey) {
      throw new BadRequestException('Attach a file before publishing');
    }

    asset.status = AssetStatus.PUBLISHED;
    asset.publishedAt = new Date();

    return this.assetsRepository.save(asset);
  }

  async unpublish(id: string, creatorId: string): Promise<Asset> {
    const asset = await this.findOwnedOrFail(id, creatorId);

    asset.status = AssetStatus.DRAFT;
    asset.publishedAt = null;

    return this.assetsRepository.save(asset);
  }

  async update(
    id: string,
    updateAssetDto: UpdateAssetDto,
    creatorId: string,
  ): Promise<Asset> {
    const asset = await this.findOwnedOrFail(id, creatorId);

    Object.assign(asset, updateAssetDto);

    if (updateAssetDto.fileKey !== undefined) {
      asset.fileUrl = this.toPublicUrl(updateAssetDto.fileKey);
    }
    if (updateAssetDto.thumbnailKey !== undefined) {
      asset.thumbnailUrl = this.toPublicUrl(updateAssetDto.thumbnailKey);
    }

    return this.assetsRepository.save(asset);
  }

  async findByCreator(creatorId: string, page = 1, limit = 20) {
    const [items, total] = await this.assetsRepository.findAndCount({
      where: { creatorId },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return { items, total, page, limit };
  }

  async deleteById(id: string, creatorId: string): Promise<void> {
    await this.findOwnedOrFail(id, creatorId);
    await this.assetsRepository.delete(id);
  }

  private toPublicUrl(key: string | undefined): string | null {
    return key
      ? `${this.configService.getOrThrow<string>('R2_PUBLIC_URL')}/${key}`
      : null;
  }

  private async findOwnedOrFail(id: string, creatorId: string): Promise<Asset> {
    const asset = await this.assetsRepository.findOne({ where: { id } });

    if (!asset) {
      throw new NotFoundException('Asset not found');
    }

    if (asset.creatorId !== creatorId) {
      throw new ForbiddenException('You can only manage your own assets');
    }

    return asset;
  }
}
