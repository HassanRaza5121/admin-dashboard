import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import type { AuthUser } from "../../types/auth";

interface TopbarProps {
  user: AuthUser; // who is logged in
  onMenuClick: () => void; // phones: open the sidebar
  onLogout: () => void; // function prop: the parent decides what logging out does
}

function Topbar({ user, onMenuClick, onLogout }: TopbarProps) {
  return (
    // sticky top-0: stays at the top while the page scrolls. backdrop-blur-sm frosts what scrolls beneath it.
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur-sm sm:px-6">
      {/* lg:hidden: the menu button exists only on phones and tablets */}
      <button
        onClick={onMenuClick}
        aria-label="Open menu" // an icon-only button needs a spoken name
        className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
      >
        <Icon name="menu" />
      </button>

      {/* ml-auto pushes this group to the far right */}
      <div className="ml-auto flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium text-slate-900">{user.name}</p>
          <p className="text-xs text-slate-500">{user.email}</p>
        </div>
        <Avatar name={user.name} />
        <Button variant="ghost" onClick={onLogout}>
          <Icon name="logout" className="size-4" />
          Logout
        </Button>
      </div>
    </header>
  );
}

export default Topbar;