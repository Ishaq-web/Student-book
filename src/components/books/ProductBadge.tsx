import { cn } from "@/lib/utils";

type BadgeTone =
  | "primary"
  | "secondary"
  | "accent"
  | "success"
  | "warning"
  | "neutral";

interface ProductBadgeProps {
  label: string;
  tone?: BadgeTone;
  className?: string;
}

const toneStyles: Record<BadgeTone, string> = {
  primary: "bg-primary-light text-primary",
  secondary: "bg-secondary text-white",
  accent: "bg-accent/15 text-warning",
  success: "bg-emerald-50 text-success",
  warning: "bg-amber-50 text-warning",
  neutral: "bg-slate-100 text-slate-700",
};

export function ProductBadge({
  label,
  tone = "neutral",
  className,
}: ProductBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-1 text-[11px] font-semibold uppercase tracking-wide",
        toneStyles[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}
