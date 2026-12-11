import { MigrationInterface, QueryRunner } from "typeorm";

export class AddAssetThumbnail1796989763262 implements MigrationInterface {
    name = 'AddAssetThumbnail1796989763262'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "asset" ADD "thumbnailUrl" text`);
        await queryRunner.query(`ALTER TABLE "asset" ADD "thumbnailKey" text`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "asset" DROP COLUMN "thumbnailKey"`);
        await queryRunner.query(`ALTER TABLE "asset" DROP COLUMN "thumbnailUrl"`);
    }

}
