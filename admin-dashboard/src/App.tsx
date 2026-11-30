import { Route, Routes } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import OverviewPage from "./pages/OverviewPage";
import UserDetailPage from "./pages/UserDetailPage";
import UsersPage from "./pages/UsersPage";
import type { AuthUser } from "./types/auth";

const demoUser: AuthUser = { name: "Admin User", email: "admin@example.com" };

function App() {
  return (
    <Routes>
      <Route element={<AppLayout user={demoUser} onLogout={() => {}} />}>
        <Route index element={<OverviewPage />} />
        <Route path="users" element={<UsersPage />} />
        {/* NEW IN DAY 6: ":userId" is a DYNAMIC segment. It matches /users/1, /users/42, /users/anything.
            The name after the colon is the key useParams returns. */}
        <Route path="users/:userId" element={<UserDetailPage />} />
      </Route>
    </Routes>
  );
}

export default App;