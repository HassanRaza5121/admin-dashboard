import { useEffect, useState } from "react";
import { Outlet, useOutletContext } from "react-router"; // NEW: useOutletContext
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import type { AuthUser } from "../../types/auth";

// The user no longer arrives as a prop. RequireAuth passes it through <Outlet context={user} />.
interface AppLayoutProps {
  onLogout: () => void;
}

function AppLayout({ onLogout }: AppLayoutProps) {
  // NEW IN DAY 6: read what the parent route passed down. The generic gives the value its type.
  const user = useOutletContext<AuthUser>();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!sidebarOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow-md"
      >
        Skip to content
      </a>
      <Sidebar open={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
      {sidebarOpen && <div className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden" onClick={() => setSidebarOpen(false)} aria-hidden="true" />}
      <div className="lg:pl-64">
        <Topbar user={user} onMenuClick={() => setSidebarOpen(true)} onLogout={onLogout} />
        <main id="main" tabIndex={-1} className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;