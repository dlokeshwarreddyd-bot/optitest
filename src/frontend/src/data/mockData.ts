import type {
  AISuggestion,
  CategoryDistribution,
  Cluster,
  DashboardMetrics,
  Report,
  TestCase,
  TrendDataPoint,
} from "@/types";

export const mockTestCases: TestCase[] = [
  {
    id: "tc-001",
    name: "User Authentication Flow",
    category: "Authentication",
    status: "active",
    priority: "high",
    lastUpdated: Date.now() - 86400000,
    description:
      "Validates login, logout, and session management across browsers.",
  },
  {
    id: "tc-002",
    name: "Shopping Cart - Add Item",
    category: "E-commerce",
    status: "active",
    priority: "high",
    lastUpdated: Date.now() - 172800000,
    description: "Tests adding products to cart with quantity validation.",
  },
  {
    id: "tc-003",
    name: "Checkout Payment Processing",
    category: "E-commerce",
    status: "redundant",
    priority: "medium",
    lastUpdated: Date.now() - 259200000,
    description: "Covers credit card, PayPal, and bank transfer payment flows.",
  },
  {
    id: "tc-004",
    name: "Password Reset via Email",
    category: "Authentication",
    status: "redundant",
    priority: "medium",
    lastUpdated: Date.now() - 345600000,
    description:
      "Validates the forgot-password email and reset-token workflow.",
  },
  {
    id: "tc-005",
    name: "Product Search Autocomplete",
    category: "Search",
    status: "optimized",
    priority: "low",
    lastUpdated: Date.now() - 432000000,
    description: "Tests real-time search suggestions and result ranking.",
  },
  {
    id: "tc-006",
    name: "User Profile Update",
    category: "Profile",
    status: "active",
    priority: "medium",
    lastUpdated: Date.now() - 518400000,
    description: "Covers name, email, avatar upload, and preferences saving.",
  },
  {
    id: "tc-007",
    name: "Order History Pagination",
    category: "E-commerce",
    status: "optimized",
    priority: "low",
    lastUpdated: Date.now() - 604800000,
    description: "Tests paginated order history view with date filtering.",
  },
  {
    id: "tc-008",
    name: "Notification Preferences",
    category: "Settings",
    status: "pending",
    priority: "low",
    lastUpdated: Date.now() - 691200000,
    description: "Validates email and push notification opt-in/opt-out.",
  },
  {
    id: "tc-009",
    name: "Admin Role Permissions",
    category: "Authentication",
    status: "active",
    priority: "high",
    lastUpdated: Date.now() - 777600000,
    description: "Tests RBAC for admin vs standard user access scopes.",
  },
  {
    id: "tc-010",
    name: "Invoice PDF Generation",
    category: "Reports",
    status: "redundant",
    priority: "medium",
    lastUpdated: Date.now() - 864000000,
    description: "Ensures correct PDF output for invoices and receipts.",
  },
  {
    id: "tc-011",
    name: "Mobile Responsive Layout",
    category: "UI",
    status: "active",
    priority: "medium",
    lastUpdated: Date.now() - 950400000,
    description: "Validates breakpoints for mobile, tablet, and desktop views.",
  },
  {
    id: "tc-012",
    name: "API Rate Limiting",
    category: "Performance",
    status: "pending",
    priority: "high",
    lastUpdated: Date.now() - 1036800000,
    description: "Tests throttling behavior when exceeding API call limits.",
  },
];

export const mockClusters: Cluster[] = [
  {
    clusterId: "cl-001",
    clusterName: "Authentication Suite",
    testCases: ["tc-001", "tc-004", "tc-009"],
    similarityScore: 0.87,
  },
  {
    clusterId: "cl-002",
    clusterName: "Checkout & Payments",
    testCases: ["tc-002", "tc-003", "tc-007"],
    similarityScore: 0.74,
  },
  {
    clusterId: "cl-003",
    clusterName: "User Management",
    testCases: ["tc-006", "tc-008"],
    similarityScore: 0.62,
  },
  {
    clusterId: "cl-004",
    clusterName: "Performance & API",
    testCases: ["tc-005", "tc-012"],
    similarityScore: 0.55,
  },
];

export const mockReports: Report[] = [
  {
    id: "rpt-001",
    analysisDate: Date.now() - 86400000,
    totalTests: 1250,
    redundantTests: 231,
    optimizedTests: 1019,
    coverageScore: 94.2,
    timeSaved: 42.5,
  },
  {
    id: "rpt-002",
    analysisDate: Date.now() - 604800000,
    totalTests: 1180,
    redundantTests: 198,
    optimizedTests: 982,
    coverageScore: 91.8,
    timeSaved: 38.2,
  },
  {
    id: "rpt-003",
    analysisDate: Date.now() - 1209600000,
    totalTests: 1095,
    redundantTests: 172,
    optimizedTests: 923,
    coverageScore: 89.4,
    timeSaved: 31.7,
  },
];

export const mockDashboardMetrics: DashboardMetrics = {
  totalTestCases: 1250,
  redundancyPercentage: 18.5,
  timeSaved: 42,
  coverageScore: 94.2,
  activeTests: 847,
  optimizedTests: 1019,
  lastAnalysisDate: Date.now() - 86400000,
};

export const mockAISuggestions: AISuggestion[] = [
  {
    id: "ai-001",
    type: "refactor",
    title: "Refactor redundant tests in Checkout Suite",
    description:
      "3 test cases share 87% overlap. Consolidate into a single parameterized test.",
    impact: "high",
  },
  {
    id: "ai-002",
    type: "prioritize",
    title: "Prioritize critical path tests in Authentication",
    description:
      "Run login and session tests first to catch blockers early in CI pipeline.",
    impact: "high",
  },
  {
    id: "ai-003",
    type: "remove",
    title: "Remove deprecated Payment Flow v1 tests",
    description:
      "Legacy payment gateway tests no longer map to active code paths.",
    impact: "medium",
  },
  {
    id: "ai-004",
    type: "merge",
    title: "Merge mobile layout tests with desktop suite",
    description:
      "Parametric approach covers both breakpoints with 40% fewer test cases.",
    impact: "medium",
  },
];

export const mockTrendData: TrendDataPoint[] = [
  { month: "Jan", active: 65, redundant: 35, optimized: 50 },
  { month: "Feb", active: 85, redundant: 28, optimized: 72 },
  { month: "Mar", active: 78, redundant: 42, optimized: 68 },
  { month: "Apr", active: 92, redundant: 31, optimized: 88 },
  { month: "May", active: 88, redundant: 25, optimized: 95 },
  { month: "Jun", active: 110, redundant: 20, optimized: 105 },
  { month: "Jul", active: 95, redundant: 38, optimized: 90 },
  { month: "Aug", active: 120, redundant: 22, optimized: 115 },
  { month: "Sep", active: 105, redundant: 18, optimized: 110 },
  { month: "Oct", active: 130, redundant: 15, optimized: 125 },
  { month: "Nov", active: 145, redundant: 12, optimized: 140 },
  { month: "Dec", active: 158, redundant: 10, optimized: 155 },
];

export const mockCategoryDistribution: CategoryDistribution[] = [
  { name: "Authentication", value: 28, color: "oklch(0.65 0.18 264)" },
  { name: "E-commerce", value: 35, color: "oklch(0.58 0.15 302)" },
  { name: "Search", value: 12, color: "oklch(0.68 0.13 186)" },
  { name: "UI", value: 15, color: "oklch(0.72 0.14 142)" },
  { name: "Performance", value: 10, color: "oklch(0.68 0.12 47)" },
];
