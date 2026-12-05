type MediaPlaceholderProps = {
  label: string;
  variant?: "default" | "dark" | "before" | "after";
};

/** Platzfläche bis echte Fotos vorliegen. Farben nur über Bau-Tokens. */
export function MediaPlaceholder({
  label,
  variant = "default",
}: MediaPlaceholderProps) {
  const bg =
    variant === "dark"
      ? "bg-bau-night-900"
      : variant === "before"
        ? "bg-bau-line-strong"
        : variant === "after"
          ? "bg-bau-surface-50"
          : "bg-bau-surface-100";

  const text =
    variant === "dark" ? "text-bau-night-300" : "text-bau-ink-500";

  return (
    <div
      className={`relative h-full w-full ${bg}`}
      style={{
        backgroundImage:
          variant === "dark"
            ? "repeating-linear-gradient(135deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 16px)"
            : variant === "before"
              ? "repeating-linear-gradient(45deg, rgba(60,50,30,0.12) 0 2px, transparent 2px 10px)"
              : "repeating-linear-gradient(135deg, rgba(23,38,58,0.05) 0 1px, transparent 1px 14px)",
      }}
    >
      <span
        className={`absolute bottom-2.5 left-3 text-[11px] font-semibold uppercase tracking-[0.14em] ${text}`}
      >
        {label}
      </span>
    </div>
  );
}
