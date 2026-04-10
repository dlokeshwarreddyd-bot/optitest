import { PageLoader } from "@/components/ui/LoadingSpinner";
import { Route as rootRoute } from "@/routes/__root";
import { createRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const OptimizationPage = lazy(() =>
  import("@/pages/Optimization").then((m) => ({ default: m.OptimizationPage })),
);

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/optimization",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <OptimizationPage />
    </Suspense>
  ),
});
