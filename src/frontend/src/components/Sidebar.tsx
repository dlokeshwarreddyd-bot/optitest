import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/appStore";
import { Link, useLocation } from "@tanstack/react-router";
import {
  BarChart3,
  Beaker,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  LayoutDashboard,
  Settings,
  Sparkles,
} from "lucide-react";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/test-cases", label: "Test Cases", icon: FlaskConical },
  { path: "/reports", label: "Reports", icon: BarChart3 },
  { path: "/optimization", label: "Optimization", icon: Sparkles },
  { path: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useAppStore();
  const isMobile = useIsMobile();
  const location = useLocation();

  if (isMobile && sidebarCollapsed) return null;

  return (
    <>
      {/* Mobile overlay */}
      {isMobile && !sidebarCollapsed && (
        <button
          type="button"
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-20 cursor-default"
          onClick={toggleSidebar}
          onKeyDown={(e) => e.key === "Escape" && toggleSidebar()}
          aria-label="Close sidebar"
        />
      )}

      <aside
        data-ocid="sidebar-nav"
        className={cn(
          "fixed left-0 top-0 bottom-0 z-30 flex flex-col bg-card border-r border-border shadow-card transition-all duration-300",
          sidebarCollapsed ? "w-[68px]" : "w-[220px]",
          isMobile && "w-[220px]",
        )}
      >
        {/* Logo */}
        <div
          className={cn(
            "flex items-center gap-2.5 px-4 py-4 border-b border-border",
            sidebarCollapsed && !isMobile ? "justify-center" : "",
          )}
        >
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0 shadow-sm">
            <Beaker className="w-4 h-4 text-primary-foreground" />
          </div>
          {(!sidebarCollapsed || isMobile) && (
            <div className="min-w-0">
              <span className="text-base font-display font-bold text-foreground">
                OptiTest
              </span>
              <p className="text-[10px] text-muted-foreground leading-none mt-0.5">
                AI Test Platform
              </p>
            </div>
          )}
        </div>

        {/* Nav items */}
        <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
          {navItems.map(({ path, label, icon: Icon }) => {
            const isActive =
              location.pathname === path ||
              (path === "/dashboard" && location.pathname === "/");

            return (
              <Link
                key={path}
                to={path}
                data-ocid={`nav-${label.toLowerCase().replace(" ", "-")}`}
                onClick={isMobile ? toggleSidebar : undefined}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-spring group",
                  isActive
                    ? "bg-primary/10 text-primary shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  sidebarCollapsed && !isMobile ? "justify-center" : "",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon
                  className={cn(
                    "w-4 h-4 flex-shrink-0 transition-spring",
                    isActive ? "text-primary" : "group-hover:text-foreground",
                  )}
                />
                {(!sidebarCollapsed || isMobile) && (
                  <span className="truncate">{label}</span>
                )}
                {isActive && (!sidebarCollapsed || isMobile) && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Collapse toggle — desktop only */}
        {!isMobile && (
          <div className="p-2 border-t border-border">
            <button
              type="button"
              onClick={toggleSidebar}
              data-ocid="sidebar-collapse-toggle"
              aria-label={
                sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
              }
              className={cn(
                "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-muted-foreground hover:bg-muted hover:text-foreground transition-spring",
                sidebarCollapsed ? "justify-center" : "",
              )}
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <>
                  <ChevronLeft className="w-4 h-4" />
                  <span>Collapse</span>
                </>
              )}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
