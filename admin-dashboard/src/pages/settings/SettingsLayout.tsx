import { NavLink, Outlet } from "react-router";
import PageHeader from "../../components/ui/PageHeader";
import { usePageTitle } from "../../hooks/usePageTitle";

// Relative paths: "profile" here resolves to /settings/profile, because this layout lives at "settings".
const tabs = [
  { to: "profile", label: "Profile" },
  { to: "security", label: "Security" },
  { to: "notifications", label: "Notifications" },
];

function SettingsLayout() {
  usePageTitle("Settings");
  return (
    <>
      <PageHeader title="Settings" description="Manage your account and preferences." />
      <nav aria-label="Settings sections" className="mb-6 flex gap-1 border-b border-slate-200">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            // The active tab gets an indigo underline. -mb-px overlaps the nav's own bottom border.
            className={({ isActive }) =>
              `-mb-px border-b-2 px-4 py-2 text-sm font-medium transition ${
                isActive ? "border-indigo-600 text-indigo-600" : "border-transparent text-slate-600 hover:text-slate-900"
              }`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>
      {/* NEW IN DAY 6: a SECOND Outlet. The Settings layout is itself a child of AppLayout, so there are two levels of nesting. */}
      <Outlet />
    </>
  );
}

export default SettingsLayout;