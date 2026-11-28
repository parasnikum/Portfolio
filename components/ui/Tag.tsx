interface TagProps {
  label: string;
  color?: string;
  className?: string;
}

export default function Tag({ label, color, className = "" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs ${className}`}
      style={{
        fontFamily: "var(--font-dm-mono)",
        backgroundColor: "rgba(255, 255, 255, 0.72)",
        border: "1px solid rgba(48, 45, 38, 0.14)",
        color: color || "#625C51",
      }}
    >
      {label}
    </span>
  );
}
