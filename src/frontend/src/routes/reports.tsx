import { PageLoader } from "@/components/ui/LoadingSpinner";
import { Route as rootRoute } from "@/routes/__root";
import { createRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const ReportsPage = lazy(() =>
  import("@/pages/Reports").then((m) => ({ default: m.ReportsPage })),
);

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reports",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ReportsPage />
    </Suspense>
  ),
});
