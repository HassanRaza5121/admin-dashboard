import { Link } from "react-router";
import Button from "../components/ui/Button";
import { buttonStyles } from "../components/ui/buttonStyles";
import { useGoBack } from "../hooks/useGoBack";
import { usePageTitle } from "../hooks/usePageTitle";

function NotFoundPage() {
  usePageTitle("Page not found");
  const goBack = useGoBack("/"); // reuse our hook

  return (
    <div className="flex flex-col items-center py-20 text-center">
      <p className="text-6xl font-bold tracking-tight text-indigo-600">404</p>
      <h1 className="mt-4 text-2xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">The page you are looking for does not exist or may have been moved.</p>
      <div className="mt-6 flex gap-3">
        <Button variant="secondary" onClick={goBack}>Go back</Button>
        <Link to="/" className={buttonStyles("primary")}>Go to overview</Link>
      </div>
    </div>
  );
}

export default NotFoundPage;