import { ReactNode } from "react";

type BadgeVariant = "success" | "warning" | "accent" | "muted" | "active";

const variants: Record<
  BadgeVariant,
  { color: string; bg: string; border: string }
> = {
  success: {
    color: "#4ADE80",
    bg: "rgba(74, 222, 128, 0.10)",
    border: "rgba(74, 222, 128, 0.25)",
  },
  warning: {
    color: "#FBBF24",
    bg: "rgba(251, 191, 36, 0.10)",
    border: "rgba(251, 191, 36, 0.25)",
  },
  accent: {
    color: "#E8643C",
    bg: "rgba(232, 100, 60, 0.12)",
    border: "rgba(232, 100, 60, 0.28)",
  },
  muted: {
    color: "#9CA3AF",
    bg: "#1A1D24",
    border: "rgba(255, 255, 255, 0.08)",
  },
  active: {
    color: "#F4F4F6",
    bg: "#222630",
    border: "rgba(255, 255, 255, 0.16)",
  },
};

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export default function Badge({
  children,
  variant = "muted",
  className = "",
}: BadgeProps) {
  const v = variants[variant];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-mono tracking-wide ${className}`}
      style={{
        color: v.color,
        backgroundColor: v.bg,
        border: `1px solid ${v.border}`,
        fontFamily: "var(--font-dm-mono)",
      }}
    >
      {children}
    </span>
  );
}
