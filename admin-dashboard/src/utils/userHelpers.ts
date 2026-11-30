import type { BadgeTone } from "../components/ui/Badge";
import { roles, statuses } from "../types/user"; // real imports: the arrays
import type { Role, Status, User } from "../types/user";
// "2026-06-12" -> "12 Jun 2026". timeZone "UTC" stops the date shifting by timezone.
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

// DAY 2 RECAP: lookup tables mapping a value to a badge color. Record forces every case.
export const roleTone: Record<Role, BadgeTone> = { admin: "indigo", editor: "sky", viewer: "slate" };
export const statusTone: Record<Status, BadgeTone> = { active: "emerald", pending: "amber", suspended: "red" };

// DAY 3 RECAP: DERIVED values. Calculated from the list, never typed by hand.
export function getUserStats(users: User[]) {
  return {
    total: users.length,
    active: users.filter((user) => user.status === "active").length,
    pending: users.filter((user) => user.status === "pending").length,
    admins: users.filter((user) => user.role === "admin").length,
  };
}

// Newest first. DAY 3 RECAP: copy with [...users] BEFORE sort(), because sort() changes its array.
export function getRecentUsers(users: User[], count = 5): User[] {
  return [...users].sort((a, b) => b.joinedAt.localeCompare(a.joinedAt)).slice(0, count);
}

export interface MonthCount {
  key: string; // "2026-11"
  label: string; // "Nov"
  count: number;
}

// Counts signups per month for the bar chart.
export function getSignupsByMonth(users: User[]): MonthCount[] {
  const counts = new Map<string, number>(); // "2026-11" -> 3
  users.forEach((user) => {
    const key = user.joinedAt.slice(0, 7); // the "YYYY-MM" part of the date
    counts.set(key, (counts.get(key) ?? 0) + 1); // add one to this month
  });
  return [...counts.entries()]
    .sort(([a], [b]) => a.localeCompare(b)) // oldest month first
    .map(([key, count]) => ({
      key,
      count,
      label: new Date(`${key}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" }),
    }));
}


// NEW IN DAY 6: TYPE GUARDS for URL values. A URL can hold ANYTHING (?role=banana), so we must check it.
// "value is Role" tells TypeScript: when this returns true, treat the value as a Role.
export function isRole(value: string | null): value is Role {
  return value !== null && (roles as readonly string[]).includes(value);
}

export function isStatus(value: string | null): value is Status {
  return value !== null && (statuses as readonly string[]).includes(value);
}

export interface UserFilterValues {
  query: string;
  role: Role | "all";
  status: Status | "all";
}

// DAY 4 RECAP: filtering is a pure util, and the visible list is derived, never stored.
export function filterUsers(users: User[], filters: UserFilterValues): User[] {
  const search = filters.query.trim().toLowerCase();
  return users.filter((user) => {
    const matchesRole = filters.role === "all" || user.role === filters.role;
    const matchesStatus = filters.status === "all" || user.status === filters.status;
    const matchesSearch = search === "" || user.name.toLowerCase().includes(search) || user.email.toLowerCase().includes(search);
    return matchesRole && matchesStatus && matchesSearch; // keep the user only if ALL match
  });
}