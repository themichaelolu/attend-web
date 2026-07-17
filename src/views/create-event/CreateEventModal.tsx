"use client";

import { useCreateEventController } from "@/controllers/create-event/useCreateEventController";
import { Button } from "@/components/ui/Button";
import type { EventDraft } from "@/use-cases/create-event/publish-event.use-case";

const COVER_HUES = [142, 28, 60, 200, 280, 320, 12, 175, 240, 95];

export function CreateEventModal({ onClose }: { onClose: () => void }) {
  const ctrl = useCreateEventController({ onClose });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
      role="dialog"
      aria-modal="true"
      aria-label="Create event"
    >
      <div
        className="flex w-full max-w-lg flex-col rounded-[24px] shadow-xl"
        style={{ background: "var(--bg)", maxHeight: "90dvh" }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b px-6 py-4"
          style={{ borderColor: "var(--ink-06)" }}
        >
          <div style={{ fontFamily: "var(--font-display)", fontSize: 20, letterSpacing: -0.4, color: "var(--ink)" }}>
            {ctrl.step === 1 && "Create event"}
            {ctrl.step === 2 && "Describe it"}
            {ctrl.step === 3 && "Final details"}
          </div>
          <StepDots total={ctrl.totalSteps} current={ctrl.step} />
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {ctrl.step === 1 && <Step1 draft={ctrl.draft} patch={ctrl.patch} />}
          {ctrl.step === 2 && <Step2 draft={ctrl.draft} patch={ctrl.patch} />}
          {ctrl.step === 3 && <Step3 draft={ctrl.draft} patch={ctrl.patch} />}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t px-6 py-4" style={{ borderColor: "var(--ink-06)" }}>
          <button
            onClick={ctrl.back}
            className="text-sm font-medium"
            style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}
          >
            {ctrl.step === 1 ? "Cancel" : "Back"}
          </button>

          {ctrl.publishError && (
            <div className="text-center text-xs" style={{ color: "var(--danger)", fontFamily: "var(--font-ui)" }}>
              {ctrl.publishError}
            </div>
          )}

          {ctrl.step < ctrl.totalSteps ? (
            <Button variant="primary" size="sm" disabled={!ctrl.canAdvance} onClick={ctrl.next}>
              Next
            </Button>
          ) : (
            <Button variant="primary" size="sm" disabled={ctrl.isPublishing} onClick={ctrl.publish}>
              {ctrl.isPublishing ? "Publishing…" : "Publish"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Step 1: Basics ───────────────────────────────────────────────────────────

function Step1({ draft, patch }: { draft: EventDraft; patch: (p: Partial<EventDraft>) => void }) {
  return (
    <div className="space-y-4">
      <Field label="Event name *">
        <input
          aria-label="Event name"
          value={draft.title}
          onChange={(e) => patch({ title: e.target.value })}
          placeholder="What's the occasion?"
          className="w-full rounded-2xl border px-4 py-3 text-[15px] outline-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--ink-08)",
            color: "var(--ink)",
            fontFamily: "var(--font-ui)",
          }}
        />
      </Field>
      <Field label="Subtitle">
        <input
          aria-label="Subtitle"
          value={draft.subtitle}
          onChange={(e) => patch({ subtitle: e.target.value })}
          placeholder="e.g. a birthday · vol. 01"
          className="w-full rounded-2xl border px-4 py-3 text-[15px] outline-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--ink-08)",
            color: "var(--ink)",
            fontFamily: "var(--font-ui)",
          }}
        />
      </Field>
      <Field label="Date & time *">
        <input
          aria-label="Date and time"
          type="datetime-local"
          value={toDatetimeLocal(draft.date)}
          onChange={(e) => patch({ date: new Date(e.target.value) })}
          className="w-full rounded-2xl border px-4 py-3 text-[15px] outline-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--ink-08)",
            color: "var(--ink)",
            fontFamily: "var(--font-ui)",
          }}
        />
      </Field>
      <Field label="Location *">
        <input
          aria-label="Location"
          value={draft.location}
          onChange={(e) => patch({ location: e.target.value })}
          placeholder="Venue or address"
          className="w-full rounded-2xl border px-4 py-3 text-[15px] outline-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--ink-08)",
            color: "var(--ink)",
            fontFamily: "var(--font-ui)",
          }}
        />
      </Field>
    </div>
  );
}

// ─── Step 2: Description & look ───────────────────────────────────────────────

function Step2({ draft, patch }: { draft: EventDraft; patch: (p: Partial<EventDraft>) => void }) {
  return (
    <div className="space-y-4">
      <Field label="Description">
        <textarea
          aria-label="Description"
          value={draft.description}
          onChange={(e) => patch({ description: e.target.value })}
          placeholder="Tell guests what to expect…"
          rows={4}
          className="w-full resize-none rounded-2xl border px-4 py-3 text-[15px] outline-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--ink-08)",
            color: "var(--ink)",
            fontFamily: "var(--font-ui)",
          }}
        />
      </Field>
      <Field label="Cover color">
        <div className="flex flex-wrap gap-2">
          {COVER_HUES.map((hue) => (
            <button
              key={hue}
              aria-label={`Cover hue ${hue}`}
              onClick={() => patch({ coverHue: hue })}
              className="h-8 w-8 rounded-full"
              style={{
                background: `oklch(72% 0.14 ${hue})`,
                outline: draft.coverHue === hue ? `2px solid var(--ink)` : "none",
                outlineOffset: 2,
              }}
            />
          ))}
        </div>
      </Field>
      <Field label="Who can see it?">
        <div className="flex gap-2">
          {(["public", "unlisted", "private"] as const).map((v) => (
            <button
              key={v}
              aria-pressed={draft.visibility === v}
              onClick={() => patch({ visibility: v })}
              className="flex-1 rounded-2xl border py-2.5 text-[13px] font-medium capitalize"
              style={{
                background: draft.visibility === v ? "var(--ink)" : "var(--surface)",
                color: draft.visibility === v ? "var(--bg)" : "var(--ink-70)",
                borderColor: draft.visibility === v ? "var(--ink)" : "var(--ink-08)",
                fontFamily: "var(--font-ui)",
              }}
            >
              {v}
            </button>
          ))}
        </div>
      </Field>
    </div>
  );
}

// ─── Step 3: Price & capacity ─────────────────────────────────────────────────

function Step3({ draft, patch }: { draft: EventDraft; patch: (p: Partial<EventDraft>) => void }) {
  return (
    <div className="space-y-4">
      <Field label="Ticket price ($)">
        <input
          aria-label="Ticket price"
          type="number"
          min={0}
          step={0.01}
          value={draft.price}
          onChange={(e) => patch({ price: parseFloat(e.target.value) || 0 })}
          className="w-full rounded-2xl border px-4 py-3 text-[15px] outline-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--ink-08)",
            color: "var(--ink)",
            fontFamily: "var(--font-ui)",
          }}
        />
        <div className="mt-1 px-1 text-[12px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
          Set to 0 for a free event
        </div>
      </Field>
      <Field label="Capacity">
        <input
          aria-label="Capacity"
          type="number"
          min={1}
          value={draft.capacity}
          onChange={(e) => patch({ capacity: parseInt(e.target.value) || 1 })}
          className="w-full rounded-2xl border px-4 py-3 text-[15px] outline-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--ink-08)",
            color: "var(--ink)",
            fontFamily: "var(--font-ui)",
          }}
        />
      </Field>
      <div
        className="rounded-2xl border p-4"
        style={{ background: "var(--surface)", borderColor: "var(--ink-06)" }}
      >
        <div className="mb-3 text-[13px] font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
          Summary
        </div>
        <SummaryRow label="Name" value={draft.title || "—"} />
        <SummaryRow label="When" value={draft.date.toLocaleDateString()} />
        <SummaryRow label="Where" value={draft.location || "—"} />
        <SummaryRow label="Visibility" value={draft.visibility} />
        <SummaryRow label="Price" value={draft.price > 0 ? `$${draft.price}` : "Free"} />
        <SummaryRow label="Capacity" value={String(draft.capacity)} />
      </div>
    </div>
  );
}

// ─── Shared ───────────────────────────────────────────────────────────────────

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div
        className="mb-1.5 px-1 text-[11px] font-semibold uppercase"
        style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)", letterSpacing: 1.4 }}
      >
        {label}
      </div>
      {children}
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-1 text-sm" style={{ fontFamily: "var(--font-ui)" }}>
      <span style={{ color: "var(--ink-50)" }}>{label}</span>
      <span className="font-medium capitalize" style={{ color: "var(--ink)" }}>{value}</span>
    </div>
  );
}

function StepDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className="rounded-full"
          style={{
            width: i + 1 === current ? 16 : 6,
            height: 6,
            background: i + 1 === current ? "var(--ink)" : "var(--ink-15)",
            transition: "width 200ms ease",
          }}
        />
      ))}
    </div>
  );
}

function toDatetimeLocal(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
