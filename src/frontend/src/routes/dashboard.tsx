import { PageLoader } from "@/components/ui/LoadingSpinner";
import { Route as rootRoute } from "@/routes/__root";
import { createRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const DashboardPage = lazy(() =>
  import("@/pages/Dashboard").then((m) => ({ default: m.DashboardPage })),
);

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <DashboardPage />
    </Suspense>
  ),
});
