import type { CSSProperties, ReactNode, SVGProps } from "react";

/** Uppercase mono kicker above each step heading. */
export function Kicker({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        letterSpacing: 1.6,
        color: "var(--ink-50)",
        textTransform: "uppercase",
        fontWeight: 600,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Large serif display heading. */
export function Title({
  children,
  size = 40,
  style,
}: {
  children: ReactNode;
  size?: number;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        fontFamily: "var(--font-display)",
        fontSize: size,
        lineHeight: 1.05,
        letterSpacing: -1.1,
        color: "var(--ink)",
        fontWeight: 400,
        textWrap: "pretty",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Italic emphasis inside a Title. */
export function Em({ children }: { children: ReactNode }) {
  return <span style={{ fontStyle: "italic" }}>{children}</span>;
}

/** Labelled form field wrapper. */
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label style={{ display: "block", marginTop: 18 }}>
      <span
        style={{
          display: "block",
          fontFamily: "var(--font-ui)",
          fontSize: 12,
          fontWeight: 600,
          color: "var(--ink-70)",
          marginBottom: 7,
        }}
      >
        {label}
      </span>
      {children}
    </label>
  );
}

export const inputStyle: CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "13px 14px",
  background: "var(--surface)",
  border: "1px solid var(--ink-15)",
  borderRadius: 11,
  fontFamily: "var(--font-ui)",
  fontSize: 15,
  color: "var(--ink)",
  outline: "none",
};

export function AppleGlyph(p: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="19" viewBox="0 0 14 18" fill="currentColor" {...p}>
      <path d="M11.7 9.4c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.4 0-2.6.8-3.3 2-1.4 2.5-.4 6.1.9 8 .7.9 1.4 2 2.5 1.9 1 0 1.4-.7 2.6-.7 1.2 0 1.6.7 2.6.6 1.1 0 1.8-.9 2.5-1.9.8-1.1 1.1-2.2 1.1-2.2 0 0-2.1-.8-2.1-3.1zM9.7 3.4C10.2 2.7 10.6 1.8 10.5 1c-.7 0-1.6.5-2.1 1.1-.5.6-.9 1.5-.8 2.3.8.1 1.6-.4 2.1-1z" />
    </svg>
  );
}

export function GoogleGlyph(p: SVGProps<SVGSVGElement>) {
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" {...p}>
      <path
        fill="#4285F4"
        d="M17.6 9.2c0-.6-.1-1.2-.2-1.8H9v3.4h4.8a4.1 4.1 0 01-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 009 18z"
      />
      <path fill="#FBBC05" d="M3.9 10.7a5.4 5.4 0 010-3.4V5H.9a9 9 0 000 8l3-2.3z" />
      <path
        fill="#EA4335"
        d="M9 3.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 00.9 5l3 2.3C4.6 5.2 6.6 3.6 9 3.6z"
      />
    </svg>
  );
}

/** Vertically-centered step body column (narrow or wide). */
export function StepBody({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "auto",
        padding: 40,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: wide ? 560 : 400,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </div>
    </div>
  );
}
