import type { User } from "@/models/user.model";
import { AvatarStack } from "@/components/ui/Avatar";

interface GuestSectionProps {
  goingUsers: User[];
  maybeCount: number;
}

export function GuestSection({ goingUsers, maybeCount }: GuestSectionProps) {
  return (
    <div className="mt-9">
      <div style={{ fontFamily: "var(--font-display)", fontSize: 24, letterSpacing: -0.5, color: "var(--ink)" }}>
        Guests <span style={{ color: "var(--ink-50)", fontStyle: "italic" }}>· {goingUsers.length} going</span>
      </div>
      <div className="mt-3.5 rounded-2xl border p-4.5" style={{ background: "var(--surface)", borderColor: "var(--ink-06)" }}>
        {goingUsers.length === 0 ? (
          <div className="text-[13px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
            Nobody&rsquo;s RSVP&rsquo;d yet — be the first.
          </div>
        ) : (
          <div className="flex items-center gap-3.5">
            <AvatarStack users={goingUsers} size={36} max={8} />
            <div className="text-sm" style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
              <b>{goingUsers[0].name.split(" ")[0]}</b>
              {goingUsers.length > 1 && `, ${goingUsers[1].name.split(" ")[0]}`}
              {goingUsers.length > 2 && ` and ${goingUsers.length - 2} other${goingUsers.length - 2 > 1 ? "s" : ""}`}
              <div className="mt-0.5 text-xs" style={{ color: "var(--ink-50)" }}>
                are going{maybeCount > 0 && ` · ${maybeCount} maybe`}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
