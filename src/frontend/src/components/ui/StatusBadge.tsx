import { cn } from "@/lib/utils";
import type { TestCasePriority, TestCaseStatus } from "@/types";

interface StatusBadgeProps {
  status: TestCaseStatus;
  className?: string;
}

interface PriorityBadgeProps {
  priority: TestCasePriority;
  className?: string;
}

const statusConfig: Record<
  TestCaseStatus,
  { label: string; className: string; dot: string }
> = {
  active: {
    label: "Active",
    className: "bg-accent/10 text-accent border border-accent/20",
    dot: "bg-accent",
  },
  redundant: {
    label: "Redundant",
    className:
      "bg-destructive/10 text-destructive border border-destructive/20",
    dot: "bg-destructive",
  },
  optimized: {
    label: "Optimized",
    className: "bg-primary/10 text-primary border border-primary/20",
    dot: "bg-primary",
  },
  pending: {
    label: "Pending",
    className: "bg-muted text-muted-foreground border border-border",
    dot: "bg-muted-foreground",
  },
};

const priorityConfig: Record<
  TestCasePriority,
  { label: string; className: string }
> = {
  high: {
    label: "High",
    className:
      "bg-destructive/10 text-destructive border border-destructive/20",
  },
  medium: {
    label: "Medium",
    className: "bg-secondary/10 text-secondary border border-secondary/20",
  },
  low: {
    label: "Low",
    className: "bg-muted text-muted-foreground border border-border",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium",
        config.className,
        className,
      )}
    >
      <span
        className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", config.dot)}
      />
      {config.label}
    </span>
  );
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  const config = priorityConfig[priority];
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
        config.className,
        className,
      )}
    >
      {config.label}
    </span>
  );
}

interface SimilarityBadgeProps {
  score: number;
  className?: string;
}

export function SimilarityBadge({ score, className }: SimilarityBadgeProps) {
  const pct = Math.round(score * 100);
  const color =
    pct >= 80
      ? "bg-destructive/10 text-destructive border border-destructive/20"
      : pct >= 60
        ? "bg-secondary/10 text-secondary border border-secondary/20"
        : "bg-accent/10 text-accent border border-accent/20";

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
        color,
        className,
      )}
    >
      {pct}% match
    </span>
  );
}
