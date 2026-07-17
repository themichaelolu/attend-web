import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "dark" | "soft" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  children?: ReactNode;
  icon?: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  fullWidth?: boolean;
}

const sizes: Record<Size, { h: number; fs: number; px: number; r: number }> = {
  sm: { h: 36, fs: 14, px: 14, r: 12 },
  md: { h: 48, fs: 16, px: 18, r: 14 },
  lg: { h: 56, fs: 17, px: 22, r: 18 },
};

const variants: Record<Variant, { bg: string; color: string; border: string }> = {
  primary: { bg: "var(--primary)", color: "var(--on-primary)", border: "transparent" },
  ghost: { bg: "transparent", color: "var(--ink)", border: "var(--ink-15)" },
  dark: { bg: "var(--ink)", color: "var(--bg)", border: "transparent" },
  soft: { bg: "var(--primary-20)", color: "var(--primary-ink)", border: "transparent" },
  danger: { bg: "transparent", color: "var(--danger)", border: "rgba(197,64,43,0.25)" },
};

export function Button({
  children,
  icon,
  variant = "primary",
  size = "md",
  className,
  fullWidth,
  disabled,
  type = "button",
  ...rest
}: ButtonProps) {
  const s = sizes[size];
  const v = variants[variant];
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-transform active:scale-[0.97] disabled:cursor-default disabled:opacity-40 ${fullWidth ? "w-full" : ""} ${className ?? ""}`}
      style={{
        height: s.h,
        padding: `0 ${s.px}px`,
        borderRadius: s.r,
        background: v.bg,
        color: v.color,
        border: `1px solid ${v.border}`,
        fontFamily: "var(--font-ui)",
        fontSize: s.fs,
        letterSpacing: -0.1,
      }}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
