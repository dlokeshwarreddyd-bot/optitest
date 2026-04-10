import { PageLoader } from "@/components/ui/LoadingSpinner";
import { Route as rootRoute } from "@/routes/__root";
import { createRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const SettingsPage = lazy(() =>
  import("@/pages/Settings").then((m) => ({ default: m.SettingsPage })),
);

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SettingsPage />
    </Suspense>
  ),
});
