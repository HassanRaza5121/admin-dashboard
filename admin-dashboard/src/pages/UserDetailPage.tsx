import { Link, useParams } from "react-router"; // NEW IN DAY 6: useParams reads the :userId part of the URL
import Avatar from "../components/ui/Avatar";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { buttonStyles } from "../components/ui/buttonStyles";
import Card from "../components/ui/Card";
import Icon from "../components/ui/Icon";
import PageHeader from "../components/ui/PageHeader";
import { users } from "../data/users";
import { useGoBack } from "../hooks/useGoBack";
import { usePageTitle } from "../hooks/usePageTitle";
import { formatDate, roleTone, statusTone } from "../utils/userHelpers";

function UserDetailPage() {
  // useParams returns an object of the dynamic parts. For path "users/:userId" it is { userId: "3" }.
  // URL params are ALWAYS strings (or undefined), never numbers.
  const { userId } = useParams<"userId">();
  const goBack = useGoBack("/users");

  // find() returns the first matching user, or undefined. Our ids are strings, so they match as they are.
  const user = users.find((candidate) => candidate.id === userId);

  // DAY 3 RECAP: Rules of Hooks. Every hook is above the early return below.
  usePageTitle(user ? user.name : "User not found");

  // EARLY RETURN: the id in the URL doesn't belong to anyone. This is NOT the global 404 (Step 6).
  if (!user) {
    return (
      <>
        <PageHeader title="User not found" />
        <Card className="p-10 text-center">
          <p className="text-sm text-slate-600">There is no user with the id "{userId}".</p>
          <div className="mt-6">
            <Link to="/users" className={buttonStyles("primary")}>Back to users</Link>
          </div>
        </Card>
      </>
    );
  }

  return (
    <>
      <div className="mb-4">
        <Button variant="ghost" onClick={goBack}>
          <Icon name="arrowLeft" className="size-4" />
          Back
        </Button>
      </div>

      <Card className="p-6">
        <div className="flex flex-wrap items-center gap-5">
          <Avatar name={user.name} size="lg" />
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold tracking-tight">{user.name}</h1>
            <p className="text-sm text-slate-600">{user.email}</p>
            <div className="mt-2 flex gap-2">
              <Badge tone={roleTone[user.role]}>{user.role}</Badge>
              <Badge tone={statusTone[user.status]}>{user.status}</Badge>
            </div>
          </div>
          {/* A mailto link styled as a button, using the shared button styles */}
          <a href={`mailto:${user.email}`} className={buttonStyles("secondary")}>Send email</a>
        </div>

        {/* dl / dt / dd is the correct HTML for label-and-value pairs */}
        <dl className="mt-6 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
          <div><dt className="text-xs uppercase tracking-wide text-slate-500">Department</dt><dd className="mt-1 font-medium">{user.department}</dd></div>
          <div><dt className="text-xs uppercase tracking-wide text-slate-500">City</dt><dd className="mt-1 font-medium">{user.city}</dd></div>
          <div><dt className="text-xs uppercase tracking-wide text-slate-500">Joined</dt><dd className="mt-1 font-medium">{formatDate(user.joinedAt)}</dd></div>
          <div><dt className="text-xs uppercase tracking-wide text-slate-500">Last active</dt><dd className="mt-1 font-medium">{formatDate(user.lastActive)}</dd></div>
        </dl>

        <p className="mt-6 border-t border-slate-100 pt-6 text-sm leading-6 text-slate-600">{user.bio}</p>
      </Card>
    </>
  );
}

export default UserDetailPage;