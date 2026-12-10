'use client';

import {
  ASSET_TYPES,
  ASSET_TYPE_LABELS,
} from '@/lib/constants/assets.constants';
import type { AssetType } from '@/lib/types/assets.types';

interface AssetFiltersProps {
  selected: AssetType | undefined;
  onSelect: (type: AssetType | undefined) => void;
}

export default function AssetFilters({
  selected,
  onSelect,
}: AssetFiltersProps) {
  return (
    <div className="flex gap-6">
      <button
        type="button"
        aria-pressed={selected === undefined}
        onClick={() => onSelect(undefined)}
      >
        All
      </button>
      {ASSET_TYPES.map((type) => (
        <button
          key={type}
          type="button"
          aria-pressed={selected === type}
          onClick={() => onSelect(type)}
        >
          {ASSET_TYPE_LABELS[type]}
        </button>
      ))}
    </div>
  );
}
