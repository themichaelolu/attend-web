import type { User } from "@/models/user.model";
import { TopBar } from "@/components/layout/TopBar";
import { Avatar } from "@/components/ui/Avatar";
import { Skeleton } from "@/components/ui/Skeleton";

export interface ProfileViewProps {
  me: User | null;
  isLoading: boolean;
}

export function ProfileView({ me, isLoading }: ProfileViewProps) {
  return (
    <div className="flex flex-1 flex-col">
      <TopBar title="Profile" />
      {isLoading || !me ? (
        <ProfileSkeleton />
      ) : (
        <div className="mx-auto w-full max-w-lg px-6 py-8 space-y-6">
          {/* Hero */}
          <div className="flex items-center gap-4">
            <Avatar user={me} size={72} />
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 26, letterSpacing: -0.6, color: "var(--ink)" }}>
                {me.name}
              </div>
              <div className="mt-0.5 text-sm" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
                {me.handle}
              </div>
            </div>
          </div>

          {/* Bio */}
          {me.bio && (
            <p className="text-[15px]" style={{ color: "var(--ink-70)", fontFamily: "var(--font-ui)", lineHeight: 1.5 }}>
              {me.bio}
            </p>
          )}

          {/* Stats */}
          {me.stats && (
            <div className="grid grid-cols-3 gap-3">
              <StatCard label="Attending" value={me.stats.attending} />
              <StatCard label="Hosted" value={me.stats.hosted} />
              <StatCard label="Friends" value={me.stats.friends} />
            </div>
          )}

          {/* Settings */}
          <div className="rounded-2xl border" style={{ borderColor: "var(--ink-06)" }}>
            <SettingRow label="Edit profile" />
            <SettingRow label="Notifications" />
            <SettingRow label="Privacy" />
            <SettingRow label="Payment methods" />
            <SettingRow label="Help & feedback" />
            <SettingRow label="Sign out" danger />
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div
      className="flex flex-col items-center rounded-2xl border p-4"
      style={{ background: "var(--surface)", borderColor: "var(--ink-06)" }}
    >
      <div style={{ fontFamily: "var(--font-display)", fontSize: 28, letterSpacing: -0.5, color: "var(--ink)" }}>
        {value}
      </div>
      <div className="mt-0.5 text-[11px] uppercase" style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1.2 }}>
        {label}
      </div>
    </div>
  );
}

function SettingRow({ label, danger = false }: { label: string; danger?: boolean }) {
  return (
    <button
      className="flex w-full items-center justify-between border-b px-5 py-4 text-left last:border-b-0"
      style={{
        borderColor: "var(--ink-06)",
        background: "var(--surface)",
        color: danger ? "var(--danger)" : "var(--ink)",
        fontFamily: "var(--font-ui)",
        fontSize: 15,
      }}
    >
      {label}
      {!danger && (
        <span style={{ color: "var(--ink-30)", fontFamily: "var(--font-mono)" }}>›</span>
      )}
    </button>
  );
}

function ProfileSkeleton() {
  return (
    <div className="mx-auto max-w-lg px-6 py-8 space-y-5" data-testid="profile-skeleton">
      <div className="flex items-center gap-4">
        <Skeleton height={72} rounded={36} />
        <div className="space-y-2">
          <Skeleton height={26} rounded={8} />
          <Skeleton height={14} rounded={7} />
        </div>
      </div>
      <Skeleton height={60} rounded={12} />
      <div className="grid grid-cols-3 gap-3">
        <Skeleton height={80} rounded={16} />
        <Skeleton height={80} rounded={16} />
        <Skeleton height={80} rounded={16} />
      </div>
    </div>
  );
}
