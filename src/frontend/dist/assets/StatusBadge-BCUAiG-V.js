import { j as jsxRuntimeExports, a as cn } from "./index-CVsYIhFF.js";
const statusConfig = {
  active: {
    label: "Active",
    className: "bg-accent/10 text-accent border border-accent/20",
    dot: "bg-accent"
  },
  redundant: {
    label: "Redundant",
    className: "bg-destructive/10 text-destructive border border-destructive/20",
    dot: "bg-destructive"
  },
  optimized: {
    label: "Optimized",
    className: "bg-primary/10 text-primary border border-primary/20",
    dot: "bg-primary"
  },
  pending: {
    label: "Pending",
    className: "bg-muted text-muted-foreground border border-border",
    dot: "bg-muted-foreground"
  }
};
const priorityConfig = {
  high: {
    label: "High",
    className: "bg-destructive/10 text-destructive border border-destructive/20"
  },
  medium: {
    label: "Medium",
    className: "bg-secondary/10 text-secondary border border-secondary/20"
  },
  low: {
    label: "Low",
    className: "bg-muted text-muted-foreground border border-border"
  }
};
function StatusBadge({ status, className }) {
  const config = statusConfig[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium",
        config.className,
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn("w-1.5 h-1.5 rounded-full flex-shrink-0", config.dot)
          }
        ),
        config.label
      ]
    }
  );
}
function PriorityBadge({ priority, className }) {
  const config = priorityConfig[priority];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
        config.className,
        className
      ),
      children: config.label
    }
  );
}
function SimilarityBadge({ score, className }) {
  const pct = Math.round(score * 100);
  const color = pct >= 80 ? "bg-destructive/10 text-destructive border border-destructive/20" : pct >= 60 ? "bg-secondary/10 text-secondary border border-secondary/20" : "bg-accent/10 text-accent border border-accent/20";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
        color,
        className
      ),
      children: [
        pct,
        "% match"
      ]
    }
  );
}
export {
  PriorityBadge as P,
  StatusBadge as S,
  SimilarityBadge as a
};
