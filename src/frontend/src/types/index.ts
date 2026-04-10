export type TestCaseId = string;
export type ClusterId = string;
export type ReportId = string;
export type Timestamp = number;

export type TestCaseStatus = "active" | "redundant" | "optimized" | "pending";
export type TestCasePriority = "high" | "medium" | "low";

export interface TestCase {
  id: TestCaseId;
  name: string;
  category: string;
  status: TestCaseStatus;
  priority: TestCasePriority;
  lastUpdated: Timestamp;
  description: string;
}

export interface TestCaseInput {
  name: string;
  category: string;
  priority: TestCasePriority;
  description: string;
}

export interface Cluster {
  clusterId: ClusterId;
  clusterName: string;
  testCases: TestCaseId[];
  similarityScore: number;
}

export interface Report {
  id: ReportId;
  analysisDate: Timestamp;
  totalTests: number;
  redundantTests: number;
  optimizedTests: number;
  coverageScore: number;
  timeSaved: number;
}

export interface DashboardMetrics {
  totalTestCases: number;
  redundancyPercentage: number;
  timeSaved: number;
  coverageScore: number;
  activeTests: number;
  optimizedTests: number;
  lastAnalysisDate: Timestamp | null;
}

export interface Settings {
  sensitivityLevel: number;
  coverageThreshold: number;
  timeBudget: number;
}

export interface AISuggestion {
  id: string;
  type: "refactor" | "prioritize" | "remove" | "merge";
  title: string;
  description: string;
  impact: "high" | "medium" | "low";
}

export interface TrendDataPoint {
  month: string;
  active: number;
  redundant: number;
  optimized: number;
}

export interface CategoryDistribution {
  name: string;
  value: number;
  color: string;
}
