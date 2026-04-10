import {
  mockClusters,
  mockDashboardMetrics,
  mockReports,
  mockTestCases,
} from "@/data/mockData";
import type {
  Cluster,
  DashboardMetrics,
  Report,
  Settings,
  TestCase,
} from "@/types";
import { create } from "zustand";

interface AnalysisState {
  isAnalyzing: boolean;
  isOptimizing: boolean;
  lastAnalysisTime: number | null;
}

interface AppState {
  testCases: TestCase[];
  clusters: Cluster[];
  reports: Report[];
  metrics: DashboardMetrics;
  settings: Settings;
  analysis: AnalysisState;
  sidebarCollapsed: boolean;

  // Actions
  setTestCases: (cases: TestCase[]) => void;
  addTestCases: (cases: TestCase[]) => void;
  setClusters: (clusters: Cluster[]) => void;
  setReports: (reports: Report[]) => void;
  setMetrics: (metrics: DashboardMetrics) => void;
  updateSettings: (settings: Partial<Settings>) => void;
  setAnalyzing: (value: boolean) => void;
  setOptimizing: (value: boolean) => void;
  setLastAnalysisTime: (time: number) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (value: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  testCases: mockTestCases,
  clusters: mockClusters,
  reports: mockReports,
  metrics: mockDashboardMetrics,
  settings: {
    sensitivityLevel: 0.75,
    coverageThreshold: 0.9,
    timeBudget: 60,
  },
  analysis: {
    isAnalyzing: false,
    isOptimizing: false,
    lastAnalysisTime: null,
  },
  sidebarCollapsed: false,

  setTestCases: (cases) => set({ testCases: cases }),
  addTestCases: (cases) =>
    set((state) => ({ testCases: [...state.testCases, ...cases] })),
  setClusters: (clusters) => set({ clusters }),
  setReports: (reports) => set({ reports }),
  setMetrics: (metrics) => set({ metrics }),
  updateSettings: (newSettings) =>
    set((state) => ({ settings: { ...state.settings, ...newSettings } })),
  setAnalyzing: (value) =>
    set((state) => ({ analysis: { ...state.analysis, isAnalyzing: value } })),
  setOptimizing: (value) =>
    set((state) => ({ analysis: { ...state.analysis, isOptimizing: value } })),
  setLastAnalysisTime: (time) =>
    set((state) => ({
      analysis: { ...state.analysis, lastAnalysisTime: time },
    })),
  toggleSidebar: () =>
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (value) => set({ sidebarCollapsed: value }),
}));
