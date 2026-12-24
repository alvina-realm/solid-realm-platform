import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AssetDetail from '@/features/asset/AssetDetail';
import { getPublishedAsset } from '@/features/asset/getPublishedAsset';

interface AssetPageProps {
  params: { id: string };
}

export async function generateMetadata({
  params,
}: AssetPageProps): Promise<Metadata> {
  const asset = await getPublishedAsset(params.id);
  return { title: `${asset?.title ?? 'Not found'} — Solid Realm` };
}

export default async function AssetPage({ params }: AssetPageProps) {
  const asset = await getPublishedAsset(params.id);
  if (!asset) {
    notFound();
  }
  return <AssetDetail asset={asset} />;
}
