import Card from "../components/ui/Card";
import PageHeader from "../components/ui/PageHeader";
import UserTable from "../components/UserTable";
import { users } from "../data/users";
import { usePageTitle } from "../hooks/usePageTitle";

function UsersPage() {
  usePageTitle("Users");
  return (
    <>
      <PageHeader title="Users" description={`${users.length} people have access to this workspace.`} />
      {/* overflow-hidden keeps the table's corners inside the card's rounded corners */}
      <Card className="overflow-hidden">
        <UserTable users={users} emptyMessage="No users found." />
      </Card>
    </>
  );
}

export default UsersPage;