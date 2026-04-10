import { KPICard } from "@/components/ui/KPICard";
import { LoadingOverlay } from "@/components/ui/LoadingSpinner";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  mockAISuggestions,
  mockCategoryDistribution,
  mockTrendData,
} from "@/data/mockData";
import { useAppStore } from "@/store/appStore";
import {
  AlertTriangle,
  BrainCircuit,
  Clock,
  FlaskConical,
  MoreHorizontal,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";

const CHART_COLORS = [
  "oklch(0.65 0.18 264)",
  "oklch(0.58 0.15 302)",
  "oklch(0.68 0.13 186)",
  "oklch(0.72 0.14 142)",
  "oklch(0.68 0.12 47)",
];

const AI_TYPE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  refactor: AlertTriangle,
  prioritize: ShieldCheck,
  remove: FlaskConical,
  merge: BrainCircuit,
};

export function DashboardPage() {
  const { metrics, analysis, setAnalyzing, testCases } = useAppStore();

  const handleAnalyze = async () => {
    setAnalyzing(true);
    toast.loading("Running AI analysis...", { id: "analyze" });
    await new Promise((r) => setTimeout(r, 2200));
    setAnalyzing(false);
    toast.success("Analysis complete! 3 redundancies detected.", {
      id: "analyze",
    });
  };

  const handleUpload = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".csv,.xlsx,.xls";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        toast.promise(new Promise((r) => setTimeout(r, 1500)), {
          loading: `Uploading ${file.name}...`,
          success: `${file.name} uploaded successfully!`,
          error: "Upload failed. Please try again.",
        });
      }
    };
    input.click();
  };

  return (
    <div className="space-y-6">
      {/* Header actions */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            Last analysis:{" "}
            {metrics.lastAnalysisDate
              ? new Date(metrics.lastAnalysisDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "Never"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleUpload}
            data-ocid="dashboard-upload-btn"
            className="gap-2"
          >
            <Upload className="w-4 h-4" />
            Upload
          </Button>
          <Button
            size="sm"
            onClick={handleAnalyze}
            disabled={analysis.isAnalyzing}
            data-ocid="dashboard-analyze-btn"
            className="gap-2"
          >
            <Sparkles className="w-4 h-4" />
            {analysis.isAnalyzing ? "Analyzing..." : "Run Analysis"}
          </Button>
        </div>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total Tests"
          value={metrics.totalTestCases.toLocaleString()}
          subtitle={`${metrics.activeTests.toLocaleString()} active`}
          icon={FlaskConical}
          variant="primary"
          trend={{ value: 5.8, label: "vs last month" }}
        />
        <KPICard
          title="Redundancy %"
          value={`${metrics.redundancyPercentage}%`}
          subtitle="Redundancy detected"
          icon={AlertTriangle}
          variant="default"
          trend={{ value: -2.1, label: "vs last month" }}
        />
        <KPICard
          title="Time Saved"
          value={`${metrics.timeSaved}h`}
          subtitle={`Saved · ${metrics.timeSaved} hours`}
          icon={Clock}
          variant="secondary"
          trend={{ value: 12.3, label: "vs last month" }}
        />
        <KPICard
          title="Coverage %"
          value={`${metrics.coverageScore}%`}
          subtitle="Test coverage"
          icon={ShieldCheck}
          variant="accent"
          trend={{ value: 3.2, label: "vs last month" }}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Trend bar chart */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">
              Optimization Trends
            </h2>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
              Past 12 months
            </span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={mockTrendData} barSize={8} barGap={2}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.94 0.01 0)"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "oklch(0.5 0.01 0)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "oklch(0.5 0.01 0)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "oklch(1.0 0.01 0)",
                  border: "1px solid oklch(0.94 0.01 0)",
                  borderRadius: "8px",
                  fontSize: 12,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar
                dataKey="active"
                name="Active"
                fill={CHART_COLORS[0]}
                radius={[3, 3, 0, 0]}
              />
              <Bar
                dataKey="redundant"
                name="Redundant"
                fill={CHART_COLORS[1]}
                radius={[3, 3, 0, 0]}
              />
              <Bar
                dataKey="optimized"
                name="Optimized"
                fill={CHART_COLORS[2]}
                radius={[3, 3, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Donut distribution */}
        <div className="bg-card rounded-xl border border-border p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">
              Test Suite Distribution
            </h2>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={mockCategoryDistribution}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
              >
                {mockCategoryDistribution.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={CHART_COLORS[index % CHART_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "oklch(1.0 0.01 0)",
                  border: "1px solid oklch(0.94 0.01 0)",
                  borderRadius: "8px",
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {mockCategoryDistribution.map((item, i) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{
                      background: CHART_COLORS[i % CHART_COLORS.length],
                    }}
                  />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
                <span className="font-medium text-foreground">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent test cases */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border shadow-card overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">
              Recent Test Cases
            </h2>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-primary gap-1"
              asChild
            >
              <a href="/test-cases">View all →</a>
            </Button>
          </div>
          <div className="divide-y divide-border">
            {testCases.slice(0, 5).map((tc) => (
              <div
                key={tc.id}
                data-ocid={`dashboard-tc-row-${tc.id}`}
                className="px-5 py-3 flex items-center gap-3 hover:bg-muted/40 transition-spring"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {tc.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{tc.category}</p>
                </div>
                <StatusBadge status={tc.status} />
              </div>
            ))}
          </div>
        </div>

        {/* AI Suggestions */}
        <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-primary" />
              <h2 className="text-sm font-semibold text-foreground">
                AI Suggestions
              </h2>
            </div>
            <button
              type="button"
              aria-label="More options"
              className="p-1 rounded hover:bg-muted transition-spring"
            >
              <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
          <div className="divide-y divide-border">
            {mockAISuggestions.slice(0, 3).map((suggestion) => {
              const Icon = AI_TYPE_ICONS[suggestion.type] ?? Sparkles;
              return (
                <button
                  type="button"
                  key={suggestion.id}
                  data-ocid={`ai-suggestion-${suggestion.id}`}
                  className="w-full text-left px-5 py-3 hover:bg-muted/40 transition-spring cursor-pointer"
                  onClick={() =>
                    toast.info(suggestion.description, {
                      description: suggestion.title,
                    })
                  }
                >
                  <div className="flex items-start gap-2.5">
                    <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <p className="text-xs text-foreground leading-relaxed">
                      {suggestion.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {analysis.isAnalyzing && (
        <div className="fixed inset-0 bg-background/60 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-card rounded-xl border border-border shadow-elevated p-8 flex flex-col items-center gap-4 min-w-[280px]">
            <div className="relative">
              <div className="w-14 h-14 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <BrainCircuit className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-foreground">
                Running AI Analysis
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Clustering and identifying redundancies...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
