import { Navigate, Outlet, useLocation } from "react-router";
import type { AuthUser } from "../types/auth";

interface RequireAuthProps {
  user: AuthUser | null; // null means nobody is logged in
}

// NEW IN DAY 6: a ROUTE GUARD. It is a layout route with no UI of its own:
// it either sends the visitor to /login, or lets the child routes render.
function RequireAuth({ user }: RequireAuthProps) {
  const location = useLocation(); // where the visitor was trying to go

  if (user === null) {
    // Remember the wanted page in the navigation "state", so login can send them back to it.
    // replace: the protected URL does not stay in history, so Back doesn't bounce into a redirect.
    return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />;
  }

  // Pass the user down to the child routes. They read it with useOutletContext (see AppLayout).
  return <Outlet context={user} />;
}

export default RequireAuth;