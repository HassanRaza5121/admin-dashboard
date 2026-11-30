import { Link } from "react-router";
import Avatar from "./ui/Avatar";
import Badge from "./ui/Badge";
import { buttonStyles } from "./ui/buttonStyles";
import { formatDate, roleTone, statusTone } from "../utils/userHelpers";
import type { User } from "../types/user";

interface UserTableProps {
  users: User[]; // already filtered by the parent (Step 7)
  emptyMessage: string;
}

function UserTable({ users, emptyMessage }: UserTableProps) {
  // DAY 3 RECAP: an EARLY RETURN for the empty case. This component has no hooks.
  if (users.length === 0) {
    return <p className="p-10 text-center text-sm text-slate-500">{emptyMessage}</p>;
  }

  return (
    // overflow-x-auto: on narrow screens the table scrolls INSIDE the card
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Users</caption>
        <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">User</th>
            <th scope="col" className="px-4 py-3 font-medium">Role</th>
            <th scope="col" className="px-4 py-3 font-medium">Status</th>
            {/* hidden on phones, shown as a table cell from "md" up */}
            <th scope="col" className="hidden px-4 py-3 font-medium md:table-cell">Joined</th>
            <th scope="col" className="px-4 py-3"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {/* DAY 4 RECAP: the key is the user's id: unique and stable */}
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-slate-50">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Avatar name={user.name} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900">{user.name}</p>
                    <p className="truncate text-xs text-slate-500">{user.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3"><Badge tone={roleTone[user.role]}>{user.role}</Badge></td>
              <td className="px-4 py-3"><Badge tone={statusTone[user.status]}>{user.status}</Badge></td>
              <td className="hidden px-4 py-3 text-slate-600 md:table-cell">{formatDate(user.joinedAt)}</td>
              <td className="px-4 py-3 text-right">
                {/* NEW IN DAY 6: the URL is BUILT from data with a template string: /users/3 */}
                <Link to={`/users/${user.id}`} className={buttonStyles("secondary")} aria-label={`View ${user.name}`}>
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;