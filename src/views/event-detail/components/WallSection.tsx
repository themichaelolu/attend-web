"use client";

import { useState } from "react";
import type { Comment } from "@/models/comment.model";
import type { User } from "@/models/user.model";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { relativeTime } from "@/lib/format";

interface WallSectionProps {
  comments: Comment[];
  me: User | null;
  online: boolean;
  isPosting: boolean;
  onPostComment: (text: string) => void;
}

export function WallSection({ comments, me, online, isPosting, onPostComment }: WallSectionProps) {
  const [text, setText] = useState("");

  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onPostComment(trimmed);
    setText("");
  };

  return (
    <div className="mt-9">
      <div
        className="mb-3.5 text-[11px] font-semibold uppercase"
        style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1.4 }}
      >
        Wall · {comments.length}
      </div>

      <div
        className="flex items-center gap-2.5 rounded-xl border py-1.5 pr-1.5 pl-3.5"
        style={{ background: "var(--surface)", borderColor: "var(--ink-08)" }}
      >
        <Avatar user={me} size={28} />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Say something nice…"
          disabled={!online}
          className="flex-1 bg-transparent py-2.5 text-sm outline-none disabled:opacity-50"
          style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}
        />
        <button
          onClick={submit}
          disabled={!text.trim() || !online || isPosting}
          className="flex h-9 w-9 items-center justify-center rounded-full disabled:cursor-default"
          style={{
            background: text.trim() ? "var(--primary)" : "var(--ink-06)",
            color: text.trim() ? "var(--on-primary)" : "var(--ink-50)",
          }}
        >
          <Icon.Send />
        </button>
      </div>

      <div className="mt-3.5 flex flex-col gap-3.5">
        {comments.length === 0 ? (
          <div
            className="rounded-xl py-7 text-center text-sm"
            style={{ background: "var(--ink-06)", color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}
          >
            Be the first to say something.
          </div>
        ) : (
          comments.map((c) => (
            <div key={c.id} className="flex gap-3">
              <Avatar user={c.user} size={32} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13px] font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
                    {c.user.name}
                  </span>
                  {c.host && (
                    <span
                      className="rounded px-1.5 py-0.5 text-[10px] font-bold uppercase"
                      style={{ color: "var(--primary-ink)", background: "var(--primary-20)", letterSpacing: 0.4 }}
                    >
                      Host
                    </span>
                  )}
                  <span className="text-[11px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)" }}>
                    {relativeTime(c.createdAt)}
                  </span>
                </div>
                <div className="mt-0.5 text-sm leading-snug" style={{ color: "var(--ink-80)", fontFamily: "var(--font-ui)" }}>
                  {c.text}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
