"use client";

import { useState } from "react";
import type { EventDetail } from "@/use-cases/events/get-event.use-case";
import type { RsvpStatus } from "@/models/event.model";
import type { User } from "@/models/user.model";
import { TopBar } from "@/components/layout/TopBar";
import { Cover } from "@/components/ui/Cover";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Confetti } from "@/components/ui/Confetti";
import { Sheet } from "@/components/ui/Sheet";
import { ErrorFallback } from "@/components/ui/ErrorFallback";
import { EmptyState } from "@/components/ui/EmptyState";
import { relDay } from "@/lib/format";
import { RsvpCard } from "./components/RsvpCard";
import { GuestSection } from "./components/GuestSection";
import { WallSection } from "./components/WallSection";
import { ShareSheetContent } from "./components/ShareSheetContent";
import { EventDetailSkeleton } from "./components/EventDetailSkeleton";

export interface EventDetailViewProps {
  detail: EventDetail | null;
  me: User | null;
  myRsvp: RsvpStatus | null;
  isHost: boolean;
  isLoading: boolean;
  isError: boolean;
  isNotFound: boolean;
  online: boolean;
  confettiTrigger: number;
  onRetry: () => void;
  onSetRsvp: (status: RsvpStatus) => void;
  isRsvpPending: boolean;
  onPostComment: (text: string) => void;
  isCommentPending: boolean;
  onBack: () => void;
  onGoToDashboard: () => void;
  onGoToCheckout: () => void;
}

export function EventDetailView({
  detail,
  me,
  myRsvp,
  isHost,
  isLoading,
  isError,
  isNotFound,
  online,
  confettiTrigger,
  onRetry,
  onSetRsvp,
  isRsvpPending,
  onPostComment,
  isCommentPending,
  onBack,
  onGoToDashboard,
  onGoToCheckout,
}: EventDetailViewProps) {
  const [shareOpen, setShareOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex flex-1 flex-col">
        <TopBar />
        <EventDetailSkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-1 flex-col">
        <TopBar />
        <div className="p-8">
          <ErrorFallback message="Couldn't load this event. Check your connection and try again." onRetry={onRetry} />
        </div>
      </div>
    );
  }

  if (isNotFound || !detail) {
    return (
      <div className="flex flex-1 flex-col">
        <TopBar />
        <div className="p-8">
          <EmptyState
            title="Event not found"
            description="This event may have been removed, or the link is incorrect."
            action={
              <Button variant="ghost" size="sm" onClick={onBack}>
                Back to Discover
              </Button>
            }
          />
        </div>
      </div>
    );
  }

  const { event, goingUsers, maybeUsers } = detail;

  return (
    <div className="relative flex flex-1 flex-col">
      <Confetti trigger={confettiTrigger} />
      <TopBar
        action={
          <>
            <button onClick={onBack} className="flex h-9 items-center gap-2 rounded-[10px] border px-3.5 text-[13px] font-medium" style={{ background: "var(--surface)", borderColor: "var(--ink-08)", color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
              <Icon.ChevronLeft className="h-4 w-4" /> Back to discover
            </button>
            <button onClick={() => setShareOpen(true)} className="flex h-9 items-center gap-2 rounded-[10px] border px-3.5 text-[13px] font-medium" style={{ background: "var(--surface)", borderColor: "var(--ink-08)", color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
              <Icon.Share className="h-4 w-4" /> Share
            </button>
          </>
        }
      />

      <div className="px-8 py-5 pb-20">
        <Cover cover={event.cover} height={320} rounded={20} title={event.title}>
          <div className="absolute bottom-4.5 left-5 flex gap-2">
            {event.visibility === "private" && (
              <DarkPill>
                <Icon.Lock /> Private
              </DarkPill>
            )}
            {event.visibility === "unlisted" && (
              <DarkPill>
                <Icon.Link /> Link-only
              </DarkPill>
            )}
            {event.visibility === "public" && (
              <DarkPill>
                <Icon.Globe /> Public
              </DarkPill>
            )}
            <DarkPill>
              <Icon.Clock /> {relDay(event.date)}
            </DarkPill>
          </div>
        </Cover>

        <div className="mt-7 grid grid-cols-[1.6fr_1fr] items-start gap-8">
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 56, lineHeight: 1, letterSpacing: -1.8, color: "var(--ink)" }}>
              {event.title}
            </div>
            {event.subtitle && (
              <div
                className="mt-2 italic"
                style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--ink-70)", letterSpacing: -0.3 }}
              >
                {event.subtitle}
              </div>
            )}

            <div
              className="mt-6 flex items-center gap-3.5 rounded-2xl border px-4 py-3.5"
              style={{ background: "var(--surface)", borderColor: "var(--ink-06)" }}
            >
              <Avatar user={event.host} size={44} />
              <div className="flex-1">
                <div
                  className="text-[10px] font-bold uppercase"
                  style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1.4 }}
                >
                  Hosted by
                </div>
                <div className="mt-0.5 text-[15px] font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
                  {event.host.id === "me" ? "You" : event.host.name}
                  {event.cohosts.length > 0 && (
                    <span className="font-normal" style={{ color: "var(--ink-50)" }}>
                      {" "}
                      + {event.cohosts.map((c) => c.name.split(" ")[0]).join(", ")}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 text-base leading-relaxed" style={{ color: "var(--ink-80)", fontFamily: "var(--font-ui)" }}>
              {event.description}
            </div>

            {event.tags.length > 0 && (
              <div className="mt-4.5 flex gap-2">
                {event.tags.map((t) => (
                  <Tag key={t}>#{t}</Tag>
                ))}
              </div>
            )}

            <GuestSection goingUsers={goingUsers} maybeCount={maybeUsers.length} />
            <WallSection
              comments={event.comments}
              me={me}
              online={online}
              isPosting={isCommentPending}
              onPostComment={onPostComment}
            />
          </div>

          <div className="sticky top-21">
            <RsvpCard
              event={event}
              myRsvp={myRsvp}
              isHost={isHost}
              online={online}
              isRsvpPending={isRsvpPending}
              onSetRsvp={onSetRsvp}
              onGoToDashboard={onGoToDashboard}
              onGoToCheckout={onGoToCheckout}
            />
          </div>
        </div>
      </div>

      <Sheet open={shareOpen} onClose={() => setShareOpen(false)} title="Invite people">
        <ShareSheetContent event={event} />
      </Sheet>
    </div>
  );
}

function DarkPill({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium text-white/95"
      style={{ background: "rgba(0,0,0,0.55)" }}
    >
      {children}
    </span>
  );
}
