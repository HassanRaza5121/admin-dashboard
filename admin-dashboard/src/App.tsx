import { Navigate, Route, Routes } from "react-router"; // NEW: Navigate
import AppLayout from "./components/layout/AppLayout";
import NotFoundPage from "./pages/NotFoundPage";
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
        {/* NEW IN DAY 6: a REDIRECT. Navigate sends the visitor elsewhere as soon as it renders.
            "replace" swaps the current history entry, so Back doesn't bounce them straight to /home again. */}
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="users/:userId" element={<UserDetailPage />} />
        {/* NEW IN DAY 6: "*" matches ANY URL no other route matched. It is the 404 page.
            Inside the layout, so the sidebar and top bar stay. Order doesn't matter: React Router
            always prefers the most specific match. */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;