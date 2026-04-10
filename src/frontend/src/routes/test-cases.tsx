import { PageLoader } from "@/components/ui/LoadingSpinner";
import { Route as rootRoute } from "@/routes/__root";
import { createRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const TestCasesPage = lazy(() =>
  import("@/pages/TestCases").then((m) => ({ default: m.TestCasesPage })),
);

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/test-cases",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <TestCasesPage />
    </Suspense>
  ),
});
