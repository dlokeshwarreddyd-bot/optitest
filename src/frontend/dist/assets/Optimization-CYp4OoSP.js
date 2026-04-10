import { c as createLucideIcon, u as useAppStore, r as reactExports, j as jsxRuntimeExports, S as Sparkles, L as LoadingOverlay, C as ChevronRight, f as ue, e as mockAISuggestions } from "./index-CVsYIhFF.js";
import { a as SimilarityBadge, S as StatusBadge } from "./StatusBadge-BCUAiG-V.js";
import { B as Badge } from "./badge-C4knKyuB.js";
import { B as Button } from "./button-BI0drdLJ.js";
import { B as BrainCircuit } from "./brain-circuit-CCEbcp_e.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
];
const GitMerge = createLucideIcon("git-merge", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
      key: "1gvzjb"
    }
  ],
  ["path", { d: "M9 18h6", key: "x1upvd" }],
  ["path", { d: "M10 22h4", key: "ceow96" }]
];
const Lightbulb = createLucideIcon("lightbulb", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
const SUGGESTION_COLORS = {
  refactor: "bg-destructive/10 text-destructive",
  prioritize: "bg-primary/10 text-primary",
  remove: "bg-secondary/10 text-secondary",
  merge: "bg-accent/10 text-accent"
};
function OptimizationPage() {
  const { clusters, testCases, setOptimizing, analysis } = useAppStore();
  const [optimizing, setLocalOptimizing] = reactExports.useState(false);
  const [appliedSuggestions, setAppliedSuggestions] = reactExports.useState(
    /* @__PURE__ */ new Set()
  );
  const handleOptimize = async () => {
    setLocalOptimizing(true);
    setOptimizing(true);
    ue.loading("Running AI optimization...", { id: "optimize" });
    await new Promise((r) => setTimeout(r, 3e3));
    setLocalOptimizing(false);
    setOptimizing(false);
    ue.success("Optimization complete! Test suite reduced by 18.5%", {
      id: "optimize"
    });
  };
  const handleApplySuggestion = (suggestionId, title) => {
    ue.promise(
      new Promise((resolve) => {
        setTimeout(() => {
          setAppliedSuggestions((prev) => /* @__PURE__ */ new Set([...prev, suggestionId]));
          resolve();
        }, 1200);
      }),
      {
        loading: "Applying suggestion...",
        success: `"${title}" applied successfully!`,
        error: "Failed to apply suggestion."
      }
    );
  };
  const getTestCasesForCluster = (ids) => testCases.filter((tc) => ids.includes(tc.id));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BrainCircuit, { className: "w-5 h-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "AI Optimization Engine" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            clusters.length,
            " clusters identified ·",
            " ",
            testCases.filter((tc) => tc.status === "redundant").length,
            " ",
            "redundancies"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: handleOptimize,
          disabled: optimizing || analysis.isOptimizing,
          "data-ocid": "optimize-run-btn",
          className: "gap-2",
          children: optimizing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4 animate-spin" }),
            "Optimizing..."
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
            "Run Optimization"
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GitMerge, { className: "w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Test Case Clusters" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: clusters.length })
        ] }),
        clusters.map((cluster) => {
          const clusterTests = getTestCasesForCluster(cluster.testCases);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `cluster-card-${cluster.clusterId}`,
              className: "relative bg-card rounded-xl border border-border p-4 shadow-card hover:shadow-elevated transition-spring",
              children: [
                optimizing && /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingOverlay, { label: "Reanalyzing cluster..." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: cluster.clusterName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                      cluster.testCases.length,
                      " test cases"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SimilarityBadge, { score: cluster.similarityScore })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Similarity Score" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      Math.round(cluster.similarityScore * 100),
                      "%"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-full rounded-full transition-all duration-700",
                      style: {
                        width: `${cluster.similarityScore * 100}%`,
                        background: cluster.similarityScore >= 0.8 ? "oklch(0.58 0.15 22)" : cluster.similarityScore >= 0.6 ? "oklch(0.58 0.15 302)" : "oklch(0.65 0.18 264)"
                      }
                    }
                  ) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: clusterTests.map((tc) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center justify-between py-1 px-2 rounded-lg bg-muted/50 text-xs",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium truncate max-w-[180px]", children: tc.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: tc.status })
                    ]
                  },
                  tc.id
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "mt-3 w-full flex items-center justify-center gap-1.5 text-xs text-primary hover:underline transition-spring",
                    onClick: () => ue.info(`Cluster: ${cluster.clusterName}`, {
                      description: `${cluster.testCases.length} test cases · ${Math.round(cluster.similarityScore * 100)}% similarity`
                    }),
                    children: [
                      "Expand cluster ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3" })
                    ]
                  }
                )
              ]
            },
            cluster.clusterId
          );
        })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbulb, { className: "w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "AI Recommendations" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: mockAISuggestions.length })
        ] }),
        mockAISuggestions.map((suggestion) => {
          const isApplied = appliedSuggestions.has(suggestion.id);
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": `ai-suggestion-${suggestion.id}`,
              className: `bg-card rounded-xl border p-4 shadow-card transition-spring ${isApplied ? "opacity-60 border-border" : "border-border hover:border-primary/30 hover:shadow-elevated"}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `px-2 py-0.5 rounded-md text-xs font-medium flex-shrink-0 mt-0.5 capitalize ${SUGGESTION_COLORS[suggestion.type] ?? "bg-muted text-muted-foreground"}`,
                    children: suggestion.type
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: suggestion.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: suggestion.description }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: `text-xs font-medium px-2 py-0.5 rounded-full ${suggestion.impact === "high" ? "bg-destructive/10 text-destructive" : suggestion.impact === "medium" ? "bg-secondary/10 text-secondary" : "bg-muted text-muted-foreground"}`,
                        children: [
                          suggestion.impact,
                          " impact"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: isApplied ? "outline" : "default",
                        size: "sm",
                        className: "text-xs h-7",
                        disabled: isApplied,
                        onClick: () => handleApplySuggestion(suggestion.id, suggestion.title),
                        "data-ocid": `apply-suggestion-${suggestion.id}`,
                        children: isApplied ? "Applied ✓" : "Apply"
                      }
                    )
                  ] })
                ] })
              ] })
            },
            suggestion.id
          );
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/5 border border-primary/20 rounded-xl p-4 shadow-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary", children: "Recommended Execution Order" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-2", children: [
            "Authentication Suite",
            "Checkout & Payments",
            "User Management",
            "Performance & API"
          ].map((name, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center font-semibold flex-shrink-0", children: i + 1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: name })
          ] }, name)) })
        ] })
      ] })
    ] })
  ] });
}
export {
  OptimizationPage
};
