import type { Notification } from "@/models/notification.model";
import { TopBar } from "@/components/layout/TopBar";
import { Avatar } from "@/components/ui/Avatar";
import { ErrorFallback } from "@/components/ui/ErrorFallback";
import { EmptyState } from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { relativeTime } from "@/lib/format";

export interface InboxViewProps {
  notifications: Notification[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onSelectEvent: (id: string) => void;
}

const KIND_ICON: Record<Notification["kind"], string> = {
  rsvp: "🎉",
  comment: "💬",
  reminder: "⏰",
  payment: "💸",
};

export function InboxView({ notifications, isLoading, isError, onRetry, onSelectEvent }: InboxViewProps) {
  return (
    <div className="flex flex-1 flex-col">
      <TopBar title="Inbox" />
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <InboxSkeleton />
        ) : isError ? (
          <div className="p-8">
            <ErrorFallback message="Couldn't load notifications." onRetry={onRetry} />
          </div>
        ) : notifications.length === 0 ? (
          <EmptyState title="You're all caught up" description="No new notifications." />
        ) : (
          <div className="mx-auto max-w-2xl px-6 py-4" data-testid="inbox-list">
            {notifications.map((n) => (
              <NotificationRow key={n.id} notification={n} onClick={() => onSelectEvent(n.eventId)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function NotificationRow({ notification, onClick }: { notification: Notification; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-start gap-3 border-b py-4 text-left"
      style={{ borderColor: "var(--ink-06)" }}
    >
      {notification.user ? (
        <Avatar user={notification.user} size={40} />
      ) : (
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg"
          style={{ background: "var(--surface)" }}
        >
          {KIND_ICON[notification.kind]}
        </div>
      )}
      <div className="min-w-0 flex-1">
        {notification.user && (
          <span className="font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-ui)", fontSize: 14 }}>
            {notification.user.name}{" "}
          </span>
        )}
        <span style={{ color: "var(--ink-70)", fontFamily: "var(--font-ui)", fontSize: 14 }}>
          {notification.text}
        </span>
        <div className="mt-0.5 text-xs" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
          {relativeTime(notification.createdAt)}
        </div>
      </div>
    </button>
  );
}

function InboxSkeleton() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-4 space-y-4" data-testid="inbox-skeleton">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton height={40} rounded={20} />
          <div className="flex-1">
            <Skeleton height={14} rounded={7} />
            <div className="mt-1.5">
              <Skeleton height={12} rounded={6} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
