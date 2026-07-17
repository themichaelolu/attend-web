"use client";

import { useState } from "react";
import type { Event } from "@/models/event.model";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { QRBlock } from "@/components/ui/QRBlock";

export function ShareSheetContent({ event }: { event: Event }) {
  const [copied, setCopied] = useState(false);
  const link = `attend.so/${event.id}-${event.title.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div className="p-6">
      <div style={{ fontFamily: "var(--font-display)", fontSize: 26, letterSpacing: -0.8, color: "var(--ink)" }}>
        Invite people
      </div>
      <div className="mt-1 text-[13px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
        Anyone with this link can see and RSVP.
      </div>

      <div
        className="mx-auto mt-5 flex w-[220px] flex-col items-center gap-3 rounded-[22px] border p-4.5"
        style={{ background: "var(--surface)", borderColor: "var(--ink-08)" }}
      >
        <QRBlock seed={event.id} />
        <div
          className="text-[11px] uppercase"
          style={{ color: "var(--ink-70)", fontFamily: "var(--font-mono)", letterSpacing: 1 }}
        >
          scan to rsvp
        </div>
      </div>

      <div
        className="mt-3.5 flex items-center gap-2.5 rounded-2xl border p-3"
        style={{ background: "var(--surface)", borderColor: "var(--ink-08)" }}
      >
        <Icon.Link style={{ color: "var(--ink-50)" }} />
        <div
          className="flex-1 truncate text-[13px]"
          style={{ fontFamily: "var(--font-mono)", color: "var(--ink)" }}
        >
          {link}
        </div>
        <Button
          variant={copied ? "soft" : "dark"}
          size="sm"
          onClick={() => {
            navigator.clipboard?.writeText(`https://${link}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          }}
        >
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
    </div>
  );
}
