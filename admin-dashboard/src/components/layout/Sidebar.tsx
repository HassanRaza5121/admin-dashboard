import { NavLink } from "react-router"; // NEW IN DAY 6: a Link that knows if it is the active page
import Icon from "../ui/Icon";
import type { IconName } from "../ui/Icon";

interface NavItem {
  to: string; // the URL it points to
  label: string; // the text
  icon: IconName;
  end?: boolean; // true = active ONLY on an exact match
}

// The menu is DATA, drawn with .map(). Adding a page means adding one line here.
const items: NavItem[] = [
  { to: "/", label: "Overview", icon: "grid", end: true },
  { to: "/users", label: "Users", icon: "users" },
  { to: "/settings", label: "Settings", icon: "sliders" },
];

interface SidebarProps {
  open: boolean; // phones only: is the slide-out menu open?
  onNavigate: () => void; // called after a link is clicked, so the menu closes
}

function Sidebar({ open, onNavigate }: SidebarProps) {
  return (
    // fixed + inset-y-0 + left-0: pinned to the left edge. lg:translate-x-0: always visible on large screens.
    // On phones it slides in and out. "invisible" also removes it from the Tab order while closed.
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-slate-900 transition-transform duration-200 lg:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full invisible lg:visible"
      }`}
    >
      <div className="flex h-16 items-center gap-3 px-5">
        <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">A</span>
        <span className="text-lg font-semibold text-white">Admin</span>
      </div>

      <nav aria-label="Main" className="flex-1 space-y-1 px-3 py-4">
        {items.map((item) => (
          <NavLink
            key={item.to} // DAY 4 RECAP: a stable key
            to={item.to}
            end={item.end} // without "end", "/" would count as active on EVERY page
            onClick={onNavigate}
            // NEW IN DAY 6: className can be a FUNCTION. NavLink passes { isActive } to it.
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Icon name={item.icon} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <p className="border-t border-slate-800 px-5 py-4 text-xs text-slate-500">Demo data only</p>
    </aside>
  );
}

export default Sidebar;