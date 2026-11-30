import { Route, Routes } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import OverviewPage from "./pages/OverviewPage";
import UsersPage from "./pages/UsersPage";
import type { AuthUser } from "./types/auth";

// TEMPORARY: a fixed user until real login exists (Step 9).
const demoUser: AuthUser = { name: "Hassan Raza", email: "hassan.raza@gmail.com" };

function App() {
  return (
    <Routes>
      {/* NEW IN DAY 6: a LAYOUT ROUTE. It has no path, only an element. Its child routes are
          drawn inside the layout's <Outlet />, so the sidebar and top bar never reload. */}
      <Route element={<AppLayout user={demoUser} onLogout={() => {}} />}>
        {/* "index" means: the child that shows when the URL is exactly the parent's path ("/") */}
        <Route index element={<OverviewPage />} />
        {/* Child paths are RELATIVE: "users" under "/" becomes "/users" */}
        <Route path="users" element={<UsersPage />} />
      </Route>
    </Routes>
  );
}

export default App;