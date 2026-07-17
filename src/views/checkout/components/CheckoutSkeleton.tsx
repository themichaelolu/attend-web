import { Skeleton } from "@/components/ui/Skeleton";

export function CheckoutSkeleton() {
  return (
    <div className="mx-auto max-w-lg px-6 py-8" data-testid="checkout-skeleton">
      <Skeleton height={56} rounded={18} />
      <div className="mt-5 flex flex-col gap-2">
        <Skeleton height={64} rounded={16} />
        <Skeleton height={64} rounded={16} />
      </div>
      <div className="mt-5">
        <Skeleton height={64} rounded={16} />
      </div>
      <div className="mt-5">
        <Skeleton height={140} rounded={16} />
      </div>
    </div>
  );
}
