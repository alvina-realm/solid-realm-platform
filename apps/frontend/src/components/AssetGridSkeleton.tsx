interface AssetGridSkeletonProps {
  count?: number;
}

export default function AssetGridSkeleton({
  count = 6,
}: AssetGridSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-video w-full bg-[var(--color-surface)]" />
          <div className="mt-3 h-5 w-2/3 bg-[var(--color-surface)]" />
          <div className="mt-2 h-3 w-1/4 bg-[var(--color-surface)]" />
        </div>
      ))}
    </div>
  );
}
