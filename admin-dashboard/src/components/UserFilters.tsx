import type { ChangeEvent } from "react";
import Button from "./ui/Button";
import Icon from "./ui/Icon";
import { inputClass } from "./ui/fieldStyles";
import { roles, statuses } from "../types/user";
import type { Role, Status } from "../types/user";

// DAY 4 RECAP: the component holds NO state. The parent (through the URL) owns the values.
interface UserFiltersProps {
  query: string;
  role: Role | "all";
  status: Status | "all";
  showClear: boolean; // true when at least one filter is active
  onQueryChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onClear: () => void;
}

function UserFilters({ query, role, status, showClear, onQueryChange, onRoleChange, onStatusChange, onClear }: UserFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
        {/* DAY 4 RECAP: a controlled input. Its value comes from the URL, so it can never disagree with it. */}
        <input
          type="search"
          value={query}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onQueryChange(event.target.value)}
          placeholder="Search by name or email"
          aria-label="Search users"
          className={`${inputClass} pl-9`}
        />
      </div>

      <select value={role} onChange={(event: ChangeEvent<HTMLSelectElement>) => onRoleChange(event.target.value)} aria-label="Filter by role" className={`${inputClass} sm:w-40`}>
        <option value="all">All roles</option>
        {roles.map((value) => <option key={value} value={value} className="capitalize">{value}</option>)}
      </select>

      <select value={status} onChange={(event: ChangeEvent<HTMLSelectElement>) => onStatusChange(event.target.value)} aria-label="Filter by status" className={`${inputClass} sm:w-40`}>
        <option value="all">All statuses</option>
        {statuses.map((value) => <option key={value} value={value}>{value}</option>)}
      </select>

      {showClear && <Button variant="ghost" onClick={onClear}>Clear</Button>}
    </div>
  );
}

export default UserFilters;