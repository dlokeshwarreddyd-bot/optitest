import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
  trend?: { value: number; label: string };
  variant?: "default" | "primary" | "secondary" | "accent";
  className?: string;
}

const variantStyles = {
  default: "border-border",
  primary: "border-primary/20 bg-primary/5",
  secondary: "border-secondary/20 bg-secondary/5",
  accent: "border-accent/20 bg-accent/5",
};

const iconStyles = {
  default: "bg-muted text-muted-foreground",
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary/10 text-secondary",
  accent: "bg-accent/10 text-accent",
};

export function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = "default",
  className,
}: KPICardProps) {
  const isPositiveTrend = trend && trend.value > 0;

  return (
    <div
      data-ocid="kpi-card"
      className={cn(
        "bg-card rounded-xl border p-5 shadow-card transition-spring hover:shadow-elevated hover:-translate-y-0.5",
        variantStyles[variant],
        className,
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={cn("p-2 rounded-lg", iconStyles[variant])}>
          <Icon className="w-4 h-4" />
        </div>
        {trend && (
          <span
            className={cn(
              "text-xs font-medium px-2 py-0.5 rounded-full",
              isPositiveTrend
                ? "bg-accent/10 text-accent"
                : "bg-destructive/10 text-destructive",
            )}
          >
            {isPositiveTrend ? "+" : ""}
            {trend.value}%
          </span>
        )}
      </div>
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
        {title}
      </p>
      <p className="text-3xl font-display font-bold text-foreground leading-tight">
        {value}
      </p>
      <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
    </div>
  );
}
