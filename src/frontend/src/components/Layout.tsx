import { Sidebar } from "@/components/Sidebar";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/appStore";
import { Outlet } from "@tanstack/react-router";
import { useLocation } from "@tanstack/react-router";
import { Bell, Menu, User } from "lucide-react";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/": "Dashboard",
  "/test-cases": "Test Cases",
  "/reports": "Reports",
  "/optimization": "Optimization",
  "/settings": "Settings",
};

const PAGE_SUBTITLES: Record<string, string> = {
  "/dashboard": "AI-powered testing insights at a glance",
  "/": "AI-powered testing insights at a glance",
  "/test-cases": "Manage, upload, and analyze your test suite",
  "/reports": "In-depth analytics and historical reports",
  "/optimization": "AI-driven test suite optimization",
  "/settings": "Configure your analysis preferences",
};

export function Layout() {
  const { sidebarCollapsed, toggleSidebar } = useAppStore();
  const isMobile = useIsMobile();
  const location = useLocation();

  const title = PAGE_TITLES[location.pathname] ?? "OptiTest";
  const subtitle = PAGE_SUBTITLES[location.pathname] ?? "";

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />

      {/* Main content */}
      <div
        className={cn(
          "flex-1 flex flex-col min-w-0 transition-all duration-300",
          !isMobile && (sidebarCollapsed ? "ml-[68px]" : "ml-[220px]"),
        )}
      >
        {/* Top header */}
        <header
          data-ocid="main-header"
          className="sticky top-0 z-10 bg-card border-b border-border px-6 py-3 flex items-center gap-4 shadow-card"
        >
          {isMobile && (
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label="Open sidebar"
              className="p-2 rounded-lg hover:bg-muted transition-spring"
            >
              <Menu className="w-5 h-5 text-muted-foreground" />
            </button>
          )}

          <div className="min-w-0 flex-1">
            <h1 className="text-lg font-display font-semibold text-foreground leading-tight">
              {title}
            </h1>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Notifications"
              data-ocid="header-notifications"
              className="relative p-2 rounded-lg hover:bg-muted transition-spring"
            >
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary border-2 border-card" />
            </button>

            <button
              type="button"
              aria-label="User menu"
              data-ocid="header-user-menu"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted transition-spring"
            >
              <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
              {!isMobile && (
                <span className="text-sm font-medium text-foreground">
                  admin@optitest.ai
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto animate-fade-in-up">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="px-6 py-3 bg-muted/40 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
