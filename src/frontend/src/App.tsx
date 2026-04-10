import { Toaster } from "@/components/ui/sonner";
import { Route as rootRoute } from "@/routes/__root";
import { Route as DashboardRoute } from "@/routes/dashboard";
import { Route as IndexRoute } from "@/routes/index";
import { Route as OptimizationRoute } from "@/routes/optimization";
import { Route as ReportsRoute } from "@/routes/reports";
import { Route as SettingsRoute } from "@/routes/settings";
import { Route as TestCasesRoute } from "@/routes/test-cases";
import { RouterProvider, createRouter } from "@tanstack/react-router";

const routeTree = rootRoute.addChildren([
  IndexRoute,
  DashboardRoute,
  TestCasesRoute,
  ReportsRoute,
  OptimizationRoute,
  SettingsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors closeButton />
    </>
  );
}
