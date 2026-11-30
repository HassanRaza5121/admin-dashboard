import Card from "../components/ui/Card";
import PageHeader from "../components/ui/PageHeader";
import { usePageTitle } from "../hooks/usePageTitle";

function OverviewPage() {
  usePageTitle("Overview"); // DAY 5 RECAP: our custom hook
  return (
    <>
      <PageHeader title="Overview" description="A summary of your workspace." />
      <Card className="p-5">
        <p className="text-sm text-slate-600">Stat cards arrive in Step 3.</p>
      </Card>
    </>
  );
}

export default OverviewPage;