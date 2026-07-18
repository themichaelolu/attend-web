import type { Avatar as AvatarType } from "@/models/user.model";

interface AvatarProps {
  user: { avatar: AvatarType } | null | undefined;
  size?: number;
  ring?: boolean;
  className?: string;
}

export function Avatar({ user, size = 32, ring = false, className }: AvatarProps) {
  if (!user) return null;
  const { hue, initial, photo } = user.avatar;
  const shadow = ring ? "0 0 0 2px var(--bg), 0 0 0 3px var(--ink-12)" : "none";

  if (photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- data-URL upload, not a remote asset next/image can optimize
      <img
        src={photo}
        alt={initial}
        className={`shrink-0 rounded-full object-cover ${className ?? ""}`}
        style={{ width: size, height: size, boxShadow: shadow }}
      />
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold text-white ${className ?? ""}`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.42,
        fontFamily: "var(--font-ui)",
        background: `linear-gradient(135deg, oklch(78% 0.12 ${hue}), oklch(64% 0.14 ${(hue + 30) % 360}))`,
        boxShadow: shadow,
      }}
    >
      {initial}
    </div>
  );
}

interface AvatarStackProps {
  users: Array<{ avatar: AvatarType } & { id?: string }>;
  size?: number;
  max?: number;
}

export function AvatarStack({ users, size = 24, max = 4 }: AvatarStackProps) {
  const shown = users.slice(0, max);
  const overlap = size * 0.35;
  return (
    <div className="flex items-center">
      {shown.map((u, i) => (
        <div key={u.id ?? i} style={{ marginLeft: i === 0 ? 0 : -overlap }}>
          <Avatar user={u} size={size} ring />
        </div>
      ))}
      {users.length > max && (
        <div
          className="flex items-center justify-center rounded-full font-semibold"
          style={{
            marginLeft: -overlap,
            width: size,
            height: size,
            fontSize: size * 0.38,
            fontFamily: "var(--font-ui)",
            background: "var(--surface-2)",
            color: "var(--ink-70)",
            boxShadow: "0 0 0 2px var(--bg)",
          }}
        >
          +{users.length - max}
        </div>
      )}
    </div>
  );
}
