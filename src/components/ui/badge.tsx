import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "pro" | "teams" | "free";

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-[var(--card)] text-[var(--foreground)] border-[var(--card-border)]",
  pro: "bg-[var(--accent)] text-white border-transparent",
  teams: "bg-[var(--success)] text-white border-transparent",
  free: "bg-[var(--muted-foreground)]/20 text-[var(--muted)] border-transparent",
};

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
}
