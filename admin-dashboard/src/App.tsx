import { Navigate, Route, Routes } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import NotFoundPage from "./pages/NotFoundPage";
import OverviewPage from "./pages/OverviewPage";
import UserDetailPage from "./pages/UserDetailPage";
import UsersPage from "./pages/UsersPage";
import NotificationsSettingsPage from "./pages/settings/NotificationsSettingsPage";
import ProfileSettingsPage from "./pages/settings/ProfileSettingsPage";
import SecuritySettingsPage from "./pages/settings/SecuritySettingsPage";
import SettingsLayout from "./pages/settings/SettingsLayout";
import type { AuthUser } from "./types/auth";

const demoUser: AuthUser = { name: "Admin User", email: "admin@example.com" };

function App() {
  return (
    <Routes>
      <Route element={<AppLayout user={demoUser} onLogout={() => {}} />}>
        <Route index element={<OverviewPage />} />
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="users/:userId" element={<UserDetailPage />} />
        {/* NEW IN DAY 6: a parent route WITH a path and a layout element. Its children fill the second Outlet. */}
        <Route path="settings" element={<SettingsLayout />}>
          {/* "/settings" alone has no tab, so the index route redirects to the first one.
              "profile" is RELATIVE to this route: it becomes /settings/profile. */}
          <Route index element={<Navigate to="profile" replace />} />
          <Route path="profile" element={<ProfileSettingsPage />} />
          <Route path="security" element={<SecuritySettingsPage />} />
          <Route path="notifications" element={<NotificationsSettingsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;