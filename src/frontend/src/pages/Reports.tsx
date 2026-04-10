import { Button } from "@/components/ui/button";
import { mockTrendData } from "@/data/mockData";
import { useAppStore } from "@/store/appStore";
import {
  Calendar,
  Download,
  FileBarChart,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";

const COVERAGE_DATA = [
  { month: "Jan", coverage: 82.4, target: 90 },
  { month: "Feb", coverage: 85.1, target: 90 },
  { month: "Mar", coverage: 84.7, target: 90 },
  { month: "Apr", coverage: 87.9, target: 90 },
  { month: "May", coverage: 89.2, target: 90 },
  { month: "Jun", coverage: 90.5, target: 90 },
  { month: "Jul", coverage: 91.3, target: 90 },
  { month: "Aug", coverage: 92.1, target: 90 },
  { month: "Sep", coverage: 93.0, target: 90 },
  { month: "Oct", coverage: 93.8, target: 90 },
  { month: "Nov", coverage: 94.0, target: 90 },
  { month: "Dec", coverage: 94.2, target: 90 },
];

export function ReportsPage() {
  const { reports } = useAppStore();

  const handleDownload = (format: "pdf" | "xlsx") => {
    toast.promise(new Promise((r) => setTimeout(r, 1200)), {
      loading: `Generating ${format.toUpperCase()} report...`,
      success: `report-${Date.now()}.${format} downloaded!`,
      error: "Export failed.",
    });
  };

  return (
    <div className="space-y-6">
      {/* Action bar */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {reports.length} analysis runs available
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleDownload("xlsx")}
            data-ocid="reports-download-xlsx"
            className="gap-2"
          >
            <Download className="w-4 h-4" />
            Export Excel
          </Button>
          <Button
            size="sm"
            onClick={() => handleDownload("pdf")}
            data-ocid="reports-download-pdf"
            className="gap-2"
          >
            <Download className="w-4 h-4" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Report cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {reports.map((report) => {
          const redundancyPct = Math.round(
            (report.redundantTests / report.totalTests) * 100,
          );
          const improvementPct = Math.round(
            ((report.totalTests - report.redundantTests) / report.totalTests) *
              100,
          );
          return (
            <div
              key={report.id}
              data-ocid={`report-card-${report.id}`}
              className="bg-card rounded-xl border border-border p-5 shadow-card hover:shadow-elevated transition-spring"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileBarChart className="w-4 h-4 text-primary" />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(report.analysisDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    Total Tests
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {report.totalTests.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    Redundant
                  </span>
                  <span className="text-sm font-semibold text-destructive flex items-center gap-1">
                    <TrendingDown className="w-3 h-3" />
                    {report.redundantTests} ({redundancyPct}%)
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    Coverage Score
                  </span>
                  <span className="text-sm font-semibold text-primary flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {report.coverageScore}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    Time Saved
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {report.timeSaved}h
                  </span>
                </div>

                {/* Progress bar */}
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Efficiency</span>
                    <span>{improvementPct}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-700"
                      style={{ width: `${improvementPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                className="w-full mt-4 text-xs text-primary"
                onClick={() =>
                  toast.info(
                    `Full report for ${new Date(report.analysisDate).toLocaleDateString()}`,
                  )
                }
                data-ocid={`report-view-${report.id}`}
              >
                View Detailed Report →
              </Button>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Coverage trend */}
        <div className="bg-card rounded-xl border border-border p-5 shadow-card">
          <h2 className="text-sm font-semibold text-foreground mb-4">
            Coverage Trend vs Target
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={COVERAGE_DATA}>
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
                domain={[75, 100]}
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
              <Line
                type="monotone"
                dataKey="coverage"
                name="Coverage %"
                stroke="oklch(0.65 0.18 264)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="target"
                name="Target %"
                stroke="oklch(0.58 0.15 302)"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Test volume */}
        <div className="bg-card rounded-xl border border-border p-5 shadow-card">
          <h2 className="text-sm font-semibold text-foreground mb-4">
            Test Volume by Month
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={mockTrendData} barSize={10}>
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
                fill="oklch(0.65 0.18 264)"
                radius={[3, 3, 0, 0]}
              />
              <Bar
                dataKey="optimized"
                name="Optimized"
                fill="oklch(0.68 0.13 186)"
                radius={[3, 3, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
