import Avatar from "../components/ui/Avatar";
import Badge from "../components/ui/Badge";
import Card from "../components/ui/Card";
import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/StatCard";
import { users } from "../data/users";
import { usePageTitle } from "../hooks/usePageTitle";
import { formatDate, getRecentUsers, getSignupsByMonth, getUserStats, roleTone } from "../utils/userHelpers";

function OverviewPage() {
  usePageTitle("Overview");

  // DAY 3 RECAP: all of these are derived during render. None is state.
  const stats = getUserStats(users);
  const signups = getSignupsByMonth(users);
  const recent = getRecentUsers(users, 5);
  const maxCount = Math.max(...signups.map((month) => month.count)); // the tallest bar = 100%

  return (
    <>
      <PageHeader title="Overview" description="A summary of your workspace." />

      {/* RESPONSIVE GRID: 1 column on phones, 2 on small screens, 4 on large */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total users" value={stats.total} icon="users" hint="All accounts" />
        <StatCard label="Active" value={stats.active} icon="grid" hint="Signed in recently" />
        <StatCard label="Pending approval" value={stats.pending} icon="sliders" hint="Waiting for review" />
        <StatCard label="Admins" value={stats.admins} icon="users" hint="Full access" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <Card className="p-5 lg:col-span-3">
          <h2 className="text-base font-semibold">New users by month</h2>
          <p className="text-sm text-slate-500">Accounts created in each month.</p>

          {/* The bar area has a FIXED height (h-40), so each bar's percentage height has something to measure against */}
          <div className="mt-6 flex h-40 items-end gap-3" role="img" aria-label="Bar chart of new users per month">
            {signups.map(({ key, count }) => (
              <div key={key} className="flex h-full flex-1 flex-col justify-end">
                {/* The bar's height comes from DATA, so it is an inline style (Tailwind can't know it in advance) */}
                <div
                  className="flex min-h-6 items-start justify-center rounded-t-md bg-indigo-500 pt-1 text-xs font-semibold text-white"
                  style={{ height: `${(count / maxCount) * 100}%` }}
                >
                  {count}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-3">
            {signups.map(({ key, label }) => (
              <span key={key} className="flex-1 text-center text-xs text-slate-500">
                {label}
              </span>
            ))}
          </div>
        </Card>

        <Card className="p-5 lg:col-span-2">
          <h2 className="text-base font-semibold">Recent signups</h2>
          <ul className="mt-4 divide-y divide-slate-100">
            {recent.map((user) => (
              <li key={user.id} className="flex items-center gap-3 py-3">
                <Avatar name={user.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500">Joined {formatDate(user.joinedAt)}</p>
                </div>
                <Badge tone={roleTone[user.role]}>{user.role}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}

export default OverviewPage;