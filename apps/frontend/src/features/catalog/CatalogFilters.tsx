import Link from 'next/link';
import {
  ASSET_TYPES,
  ASSET_TYPE_LABELS,
} from '@/lib/constants/assets.constants';
import type { AssetType } from '@/lib/types/assets.types';
import { buildCatalogHref } from './catalogSearch';

interface CatalogFiltersProps {
  activeType: AssetType | undefined;
}

const FILTERS = [
  { type: undefined, label: 'All' },
  ...ASSET_TYPES.map((type) => ({ type, label: ASSET_TYPE_LABELS[type] })),
];

export default function CatalogFilters({ activeType }: CatalogFiltersProps) {
  return (
    <nav aria-label="Filter by type">
      <ul className="flex gap-6">
        {FILTERS.map(({ type, label }) => {
          const isActive = type === activeType;
          return (
            <li key={label}>
              <Link
                href={buildCatalogHref({ type })}
                scroll={false}
                aria-current={isActive ? 'page' : undefined}
                className={`label-base transition-colors hover:text-[var(--color-text)] ${
                  isActive
                    ? 'text-[var(--color-text)] underline underline-offset-8'
                    : ''
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
