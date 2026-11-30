import { useEffect, useState } from "react";
import { Outlet } from "react-router"; // NEW IN DAY 6: the "hole" where the matched child page appears
import Sidebar from "./Sidebar"
import Topbar from "./Topbar";
import type { AuthUser } from "../../types/auth";

interface AppLayoutProps {
  user: AuthUser;
  onLogout: () => void;
}

function AppLayout({ user, onLogout }: AppLayoutProps) {
  // DAY 3 RECAP: state for the phone menu. false means closed.
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // DAY 5 RECAP: an event listener WITH cleanup. Escape closes the open menu.
  useEffect(() => {
    if (!sidebarOpen) return; // nothing to listen for while closed
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown); // cleanup
  }, [sidebarOpen]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* Accessibility: keyboard users can jump past the menu. Visible only when focused. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow-md"
      >
        Skip to content
      </a>

      <Sidebar open={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />

      {/* The dark overlay behind the phone menu. Clicking it closes the menu. */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden" onClick={() => setSidebarOpen(false)} aria-hidden="true" />
      )}

      {/* lg:pl-64 leaves room for the fixed sidebar on large screens */}
      <div className="lg:pl-64">
        <Topbar user={user} onMenuClick={() => setSidebarOpen(true)} onLogout={onLogout} />
        <main id="main" tabIndex={-1} className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
          {/* The matched child route (Overview, Users, ...) is drawn RIGHT HERE */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;