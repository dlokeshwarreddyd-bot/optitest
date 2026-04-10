import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ClusterId = bigint;
export interface Settings {
    coverageThreshold: number;
    sensitivityLevel: number;
    timeBudget: number;
}
export type Timestamp = bigint;
export type ReportId = bigint;
export interface DashboardMetrics {
    timeSaved: number;
    optimizedTests: bigint;
    redundancyPercentage: number;
    activeTests: bigint;
    coverageScore: number;
    lastAnalysisDate?: Timestamp;
    totalTestCases: bigint;
}
export interface TestCase {
    id: TestCaseId;
    status: TestCaseStatus;
    name: string;
    lastUpdated: Timestamp;
    description: string;
    category: string;
    priority: TestCasePriority;
}
export interface Cluster {
    testCases: Array<TestCaseId>;
    clusterName: string;
    similarityScore: number;
    clusterId: ClusterId;
}
export interface TestCaseInput {
    name: string;
    description: string;
    category: string;
    priority: TestCasePriority;
}
export interface Report {
    id: ReportId;
    totalTests: bigint;
    timeSaved: number;
    analysisDate: Timestamp;
    optimizedTests: bigint;
    redundantTests: bigint;
    coverageScore: number;
}
export type TestCaseId = bigint;
export enum TestCasePriority {
    low = "low",
    high = "high",
    medium = "medium"
}
export enum TestCaseStatus {
    active = "active",
    redundant = "redundant",
    pending = "pending",
    optimized = "optimized"
}
export interface backendInterface {
    getClusters(): Promise<Array<Cluster>>;
    getDashboardMetrics(): Promise<DashboardMetrics>;
    getReports(): Promise<Array<Report>>;
    getSettings(): Promise<Settings>;
    getTestCases(): Promise<Array<TestCase>>;
    runAnalysis(): Promise<Report>;
    runOptimization(): Promise<Array<Cluster>>;
    updateSettings(newSettings: Settings): Promise<Settings>;
    uploadTestCases(inputs: Array<TestCaseInput>): Promise<bigint>;
}
