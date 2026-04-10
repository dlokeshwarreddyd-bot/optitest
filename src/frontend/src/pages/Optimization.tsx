import { LoadingOverlay } from "@/components/ui/LoadingSpinner";
import { SimilarityBadge, StatusBadge } from "@/components/ui/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockAISuggestions } from "@/data/mockData";
import { useAppStore } from "@/store/appStore";
import {
  BrainCircuit,
  ChevronRight,
  GitMerge,
  Lightbulb,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const SUGGESTION_COLORS: Record<string, string> = {
  refactor: "bg-destructive/10 text-destructive",
  prioritize: "bg-primary/10 text-primary",
  remove: "bg-secondary/10 text-secondary",
  merge: "bg-accent/10 text-accent",
};

export function OptimizationPage() {
  const { clusters, testCases, setOptimizing, analysis } = useAppStore();
  const [optimizing, setLocalOptimizing] = useState(false);
  const [appliedSuggestions, setAppliedSuggestions] = useState<Set<string>>(
    new Set(),
  );

  const handleOptimize = async () => {
    setLocalOptimizing(true);
    setOptimizing(true);
    toast.loading("Running AI optimization...", { id: "optimize" });
    await new Promise((r) => setTimeout(r, 3000));
    setLocalOptimizing(false);
    setOptimizing(false);
    toast.success("Optimization complete! Test suite reduced by 18.5%", {
      id: "optimize",
    });
  };

  const handleApplySuggestion = (suggestionId: string, title: string) => {
    toast.promise(
      new Promise<void>((resolve) => {
        setTimeout(() => {
          setAppliedSuggestions((prev) => new Set([...prev, suggestionId]));
          resolve();
        }, 1200);
      }),
      {
        loading: "Applying suggestion...",
        success: `"${title}" applied successfully!`,
        error: "Failed to apply suggestion.",
      },
    );
  };

  const getTestCasesForCluster = (ids: string[]) =>
    testCases.filter((tc) => ids.includes(tc.id));

  return (
    <div className="space-y-6">
      {/* Header actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <BrainCircuit className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">
              AI Optimization Engine
            </p>
            <p className="text-xs text-muted-foreground">
              {clusters.length} clusters identified ·{" "}
              {testCases.filter((tc) => tc.status === "redundant").length}{" "}
              redundancies
            </p>
          </div>
        </div>
        <Button
          onClick={handleOptimize}
          disabled={optimizing || analysis.isOptimizing}
          data-ocid="optimize-run-btn"
          className="gap-2"
        >
          {optimizing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Optimizing...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Run Optimization
            </>
          )}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Clusters */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <GitMerge className="w-4 h-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold text-foreground">
              Test Case Clusters
            </h2>
            <Badge variant="secondary" className="text-xs">
              {clusters.length}
            </Badge>
          </div>

          {clusters.map((cluster) => {
            const clusterTests = getTestCasesForCluster(cluster.testCases);
            return (
              <div
                key={cluster.clusterId}
                data-ocid={`cluster-card-${cluster.clusterId}`}
                className="relative bg-card rounded-xl border border-border p-4 shadow-card hover:shadow-elevated transition-spring"
              >
                {optimizing && (
                  <LoadingOverlay label="Reanalyzing cluster..." />
                )}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {cluster.clusterName}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {cluster.testCases.length} test cases
                    </p>
                  </div>
                  <SimilarityBadge score={cluster.similarityScore} />
                </div>

                {/* Similarity visualization */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Similarity Score</span>
                    <span>{Math.round(cluster.similarityScore * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${cluster.similarityScore * 100}%`,
                        background:
                          cluster.similarityScore >= 0.8
                            ? "oklch(0.58 0.15 22)"
                            : cluster.similarityScore >= 0.6
                              ? "oklch(0.58 0.15 302)"
                              : "oklch(0.65 0.18 264)",
                      }}
                    />
                  </div>
                </div>

                {/* Test case list */}
                <div className="space-y-1.5">
                  {clusterTests.map((tc) => (
                    <div
                      key={tc.id}
                      className="flex items-center justify-between py-1 px-2 rounded-lg bg-muted/50 text-xs"
                    >
                      <span className="text-foreground font-medium truncate max-w-[180px]">
                        {tc.name}
                      </span>
                      <StatusBadge status={tc.status} />
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="mt-3 w-full flex items-center justify-center gap-1.5 text-xs text-primary hover:underline transition-spring"
                  onClick={() =>
                    toast.info(`Cluster: ${cluster.clusterName}`, {
                      description: `${cluster.testCases.length} test cases · ${Math.round(cluster.similarityScore * 100)}% similarity`,
                    })
                  }
                >
                  Expand cluster <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>

        {/* AI Suggestions */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-4 h-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold text-foreground">
              AI Recommendations
            </h2>
            <Badge variant="secondary" className="text-xs">
              {mockAISuggestions.length}
            </Badge>
          </div>

          {mockAISuggestions.map((suggestion) => {
            const isApplied = appliedSuggestions.has(suggestion.id);
            return (
              <div
                key={suggestion.id}
                data-ocid={`ai-suggestion-${suggestion.id}`}
                className={`bg-card rounded-xl border p-4 shadow-card transition-spring ${
                  isApplied
                    ? "opacity-60 border-border"
                    : "border-border hover:border-primary/30 hover:shadow-elevated"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`px-2 py-0.5 rounded-md text-xs font-medium flex-shrink-0 mt-0.5 capitalize ${SUGGESTION_COLORS[suggestion.type] ?? "bg-muted text-muted-foreground"}`}
                  >
                    {suggestion.type}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      {suggestion.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {suggestion.description}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          suggestion.impact === "high"
                            ? "bg-destructive/10 text-destructive"
                            : suggestion.impact === "medium"
                              ? "bg-secondary/10 text-secondary"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {suggestion.impact} impact
                      </span>
                      <Button
                        variant={isApplied ? "outline" : "default"}
                        size="sm"
                        className="text-xs h-7"
                        disabled={isApplied}
                        onClick={() =>
                          handleApplySuggestion(suggestion.id, suggestion.title)
                        }
                        data-ocid={`apply-suggestion-${suggestion.id}`}
                      >
                        {isApplied ? "Applied ✓" : "Apply"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Execution order recommendation */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 shadow-card">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-primary" />
              <p className="text-sm font-semibold text-primary">
                Recommended Execution Order
              </p>
            </div>
            <ol className="space-y-2">
              {[
                "Authentication Suite",
                "Checkout & Payments",
                "User Management",
                "Performance & API",
              ].map((name, i) => (
                <li key={name} className="flex items-center gap-2 text-xs">
                  <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center font-semibold flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-foreground">{name}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
