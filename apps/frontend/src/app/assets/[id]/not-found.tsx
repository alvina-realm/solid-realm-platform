import Link from 'next/link';
import { CATALOG_PATH } from '@/features/catalog/catalogSearch';

export default function AssetNotFound() {
  return (
    <main className="page-container">
      <h1 className="heading-primary">Not found</h1>
      <p className="text-subtitle">It does not exist or is not published.</p>
      <Link href={CATALOG_PATH} className="link-label mt-6 inline-block">
        Back to the catalog
      </Link>
    </main>
  );
}
