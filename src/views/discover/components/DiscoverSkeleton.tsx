import { Skeleton } from "@/components/ui/Skeleton";

function CardSkeleton({ height = 150 }: { height?: number }) {
  return (
    <div className="overflow-hidden rounded-[18px] border p-2.5" style={{ borderColor: "var(--ink-06)" }}>
      <Skeleton height={height} rounded={12} />
      <div className="px-1.5 pt-3 pb-1">
        <Skeleton height={20} width="70%" />
        <div className="mt-2">
          <Skeleton height={12} width="40%" />
        </div>
      </div>
    </div>
  );
}

export function DiscoverSkeleton() {
  return (
    <div className="px-8 py-7" data-testid="discover-skeleton">
      <Skeleton height={14} width={220} />
      <div className="mt-2">
        <Skeleton height={48} width={420} />
      </div>
      <div className="mt-6 flex gap-2">
        <Skeleton height={32} width={70} rounded={999} />
        <Skeleton height={32} width={90} rounded={999} />
        <Skeleton height={32} width={90} rounded={999} />
        <Skeleton height={32} width={90} rounded={999} />
      </div>
      <div className="mt-6 grid grid-cols-[1.7fr_1fr] gap-6">
        <CardSkeleton height={220} />
        <Skeleton height={220} rounded={18} />
      </div>
      <div className="mt-7 grid grid-cols-3 gap-4">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  );
}
