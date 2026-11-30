import Card from "../components/ui/Card";
import PageHeader from "../components/ui/PageHeader";
import { usePageTitle } from "../hooks/usePageTitle";

function UsersPage() {
  usePageTitle("Users");
  return (
    <>
      <PageHeader title="Users" description="Everyone with access to this workspace." />
      <Card className="p-5">
        <p className="text-sm text-slate-600">The user table arrives in Step 4.</p>
      </Card>
    </>
  );
}

export default UsersPage;