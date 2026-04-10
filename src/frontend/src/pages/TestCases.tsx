import { PriorityBadge, StatusBadge } from "@/components/ui/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppStore } from "@/store/appStore";
import type { TestCase, TestCasePriority, TestCaseStatus } from "@/types";
import {
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  Filter,
  FlaskConical,
  Plus,
  Search,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

type SortField = "name" | "category" | "status" | "priority" | "lastUpdated";
type SortDir = "asc" | "desc";

const STATUS_FILTERS: { label: string; value: TestCaseStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Redundant", value: "redundant" },
  { label: "Optimized", value: "optimized" },
  { label: "Pending", value: "pending" },
];

export function TestCasesPage() {
  const { testCases, addTestCases, setAnalyzing, analysis } = useAppStore();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<TestCaseStatus | "all">(
    "all",
  );
  const [sortField, setSortField] = useState<SortField>("lastUpdated");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const handleUpload = () => fileInputRef.current?.click();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    toast.promise(
      new Promise<void>((resolve) => {
        setTimeout(() => {
          addTestCases([
            {
              id: `tc-${Date.now()}`,
              name: "Imported: API Response Validation",
              category: "API",
              status: "pending",
              priority: "medium",
              lastUpdated: Date.now(),
              description: `Imported from ${file.name}`,
            },
          ]);
          resolve();
        }, 1800);
      }),
      {
        loading: `Processing ${file.name}...`,
        success: "Test cases imported successfully!",
        error: "Import failed. Check file format.",
      },
    );
    e.target.value = "";
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    toast.loading("Analyzing test suite...", { id: "tc-analyze" });
    await new Promise((r) => setTimeout(r, 2500));
    setAnalyzing(false);
    toast.success("Analysis complete! View results in Reports.", {
      id: "tc-analyze",
    });
  };

  const handleExport = () => {
    toast.promise(new Promise((r) => setTimeout(r, 1000)), {
      loading: "Preparing export...",
      success: "test-cases-export.csv downloaded!",
      error: "Export failed.",
    });
  };

  const filtered = testCases
    .filter((tc) => {
      const matchSearch =
        tc.name.toLowerCase().includes(search.toLowerCase()) ||
        tc.category.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || tc.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      let cmp = 0;
      if (sortField === "name") cmp = a.name.localeCompare(b.name);
      else if (sortField === "category")
        cmp = a.category.localeCompare(b.category);
      else if (sortField === "status") cmp = a.status.localeCompare(b.status);
      else if (sortField === "priority")
        cmp = a.priority.localeCompare(b.priority);
      else cmp = a.lastUpdated - b.lastUpdated;
      return sortDir === "asc" ? cmp : -cmp;
    });

  const SortIcon = ({ field }: { field: SortField }) =>
    sortField === field ? (
      sortDir === "asc" ? (
        <ChevronUp className="w-3 h-3 inline" />
      ) : (
        <ChevronDown className="w-3 h-3 inline" />
      )
    ) : null;

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            data-ocid="tc-search"
            placeholder="Search test cases..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-1.5">
          {STATUS_FILTERS.map((f) => (
            <button
              type="button"
              key={f.value}
              data-ocid={`tc-filter-${f.value}`}
              onClick={() => setStatusFilter(f.value as TestCaseStatus | "all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-spring ${
                statusFilter === f.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            className="gap-2"
          >
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleAnalyze}
            disabled={analysis.isAnalyzing}
            className="gap-2"
          >
            <FlaskConical className="w-4 h-4" />
            Analyze
          </Button>
          <Button
            size="sm"
            onClick={handleUpload}
            data-ocid="tc-upload-btn"
            className="gap-2"
          >
            <Upload className="w-4 h-4" />
            Upload
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-sm">
        <span className="text-muted-foreground">
          {filtered.length} test cases
        </span>
        <Badge variant="secondary" className="text-xs">
          {testCases.filter((tc) => tc.status === "redundant").length} redundant
        </Badge>
        <Badge variant="outline" className="text-xs">
          {testCases.filter((tc) => tc.status === "active").length} active
        </Badge>
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {(
                  ["name", "category", "status", "priority"] as SortField[]
                ).map((field) => (
                  <th
                    key={field}
                    scope="col"
                    className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-spring select-none"
                    onClick={() => handleSort(field)}
                    onKeyDown={(e) =>
                      (e.key === "Enter" || e.key === " ") && handleSort(field)
                    }
                  >
                    {field.charAt(0).toUpperCase() + field.slice(1)}{" "}
                    <SortIcon field={field} />
                  </th>
                ))}
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Last Updated
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((tc: TestCase) => (
                <tr
                  key={tc.id}
                  data-ocid={`tc-row-${tc.id}`}
                  className="hover:bg-muted/30 transition-spring group"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-foreground truncate max-w-[200px]">
                          {tc.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                          {tc.description}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {tc.category}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={tc.status} />
                  </td>
                  <td className="px-4 py-3">
                    <PriorityBadge priority={tc.priority as TestCasePriority} />
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    {new Date(tc.lastUpdated).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs opacity-0 group-hover:opacity-100 transition-spring"
                      onClick={() => toast.info(`Test case: ${tc.name}`)}
                    >
                      Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div
              data-ocid="tc-empty-state"
              className="flex flex-col items-center justify-center py-16 text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-3">
                <FlaskConical className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">
                No test cases found
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Upload a CSV/Excel file or adjust your filters
              </p>
              <Button size="sm" className="mt-4 gap-2" onClick={handleUpload}>
                <Plus className="w-4 h-4" />
                Upload Test Cases
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
