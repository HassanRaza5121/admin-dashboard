import { useSearchParams } from "react-router"; // NEW IN DAY 6
import Card from "../components/ui/Card";
import PageHeader from "../components/ui/PageHeader";
import UserFilters from "../components/UserFilters";
import UserTable from "../components/UserTable";
import { users } from "../data/users";
import { usePageTitle } from "../hooks/usePageTitle";
import { filterUsers, isRole, isStatus } from "../utils/userHelpers";
import type { Role, Status } from "../types/user";

function UsersPage() {
  usePageTitle("Users");

  // useSearchParams works like useState, but the value lives in the URL after the "?".
  // searchParams reads it. setSearchParams changes the URL (and re-renders).
  const [searchParams, setSearchParams] = useSearchParams();

  // READ the filters from the URL. A missing or invalid value falls back to a safe default.
  const query = searchParams.get("q") ?? ""; // get() returns the value, or null if absent
  const roleParam = searchParams.get("role");
  const statusParam = searchParams.get("status");
  const role: Role | "all" = isRole(roleParam) ? roleParam : "all"; // ?role=banana becomes "all"
  const status: Status | "all" = isStatus(statusParam) ? statusParam : "all";

  // WRITE one filter. replace=true overwrites the current history entry instead of adding one.
  const updateParam = (key: string, value: string, replace: boolean) => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous); // DAY 3 RECAP: COPY, never mutate the old one
        if (value === "" || value === "all") next.delete(key); // keep the URL clean: no ?role=all
        else next.set(key, value);
        return next;
      },
      { replace }
    );
  };

  // DAY 3 RECAP: derived values
  const visibleUsers = filterUsers(users, { query, role, status });
  const hasActiveFilters = query !== "" || role !== "all" || status !== "all";

  return (
    <>
      <PageHeader title="Users" description={`Showing ${visibleUsers.length} of ${users.length} people.`} />
      <Card className="overflow-hidden">
        <UserFilters
          query={query}
          role={role}
          status={status}
          showClear={hasActiveFilters}
          // Typing updates the URL on EVERY keystroke, so replace: true stops one history entry per letter.
          onQueryChange={(value) => updateParam("q", value, true)}
          // A dropdown choice is a deliberate step, so Back can undo it.
          onRoleChange={(value) => updateParam("role", value, false)}
          onStatusChange={(value) => updateParam("status", value, false)}
          onClear={() => setSearchParams({})} // an empty object clears every parameter
        />
        <UserTable users={visibleUsers} emptyMessage="No users match these filters." />
      </Card>
    </>
  );
}

export default UsersPage;