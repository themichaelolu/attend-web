import { Skeleton } from "@/components/ui/Skeleton";

export function EventDetailSkeleton() {
  return (
    <div className="px-8 py-5" data-testid="event-detail-skeleton">
      <Skeleton height={320} rounded={20} />
      <div className="mt-7 grid grid-cols-[1.6fr_1fr] gap-8">
        <div>
          <Skeleton height={48} width="70%" />
          <div className="mt-3">
            <Skeleton height={20} width="40%" />
          </div>
          <div className="mt-6">
            <Skeleton height={64} rounded={14} />
          </div>
          <div className="mt-6 flex flex-col gap-2">
            <Skeleton height={16} />
            <Skeleton height={16} />
            <Skeleton height={16} width="60%" />
          </div>
        </div>
        <Skeleton height={340} rounded={20} />
      </div>
    </div>
  );
}
