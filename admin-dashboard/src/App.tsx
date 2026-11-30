import { useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import OverviewPage from "./pages/OverviewPage";
import UserDetailPage from "./pages/UserDetailPage";
import UsersPage from "./pages/UsersPage";
import NotificationsSettingsPage from "./pages/settings/NotificationsSettingsPage";
import ProfileSettingsPage from "./pages/settings/ProfileSettingsPage";
import SecuritySettingsPage from "./pages/settings/SecuritySettingsPage";
import SettingsLayout from "./pages/settings/SettingsLayout";
import RequireAuth from "./routes/RequireAuth";
import { clearSession, loadSession, saveSession } from "./utils/auth";
import type { AuthUser } from "./types/auth";

function App() {
  // DAY 5 RECAP: lazy initial state. The session is read from storage ONCE, on the first render.
  const [user, setUser] = useState<AuthUser | null>(loadSession);

  const login = (nextUser: AuthUser) => {
    saveSession(nextUser); // remember across refreshes
    setUser(nextUser);
  };

  const logout = () => {
    clearSession();
    setUser(null); // RequireAuth sees null and redirects to /login by itself
  };

  return (
    <Routes>
      {/* Public route */}
      <Route path="/login" element={<LoginPage user={user} onLogin={login} />} />

      {/* NEW IN DAY 6: everything inside RequireAuth is PROTECTED. It is a layout route
          that either redirects to /login or renders its children through <Outlet />. */}
      <Route element={<RequireAuth user={user} />}>
        <Route element={<AppLayout onLogout={logout} />}>
          <Route index element={<OverviewPage />} />
          <Route path="home" element={<Navigate to="/" replace />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="users/:userId" element={<UserDetailPage />} />
          <Route path="settings" element={<SettingsLayout />}>
            <Route index element={<Navigate to="profile" replace />} />
            <Route path="profile" element={<ProfileSettingsPage />} />
            <Route path="security" element={<SecuritySettingsPage />} />
            <Route path="notifications" element={<NotificationsSettingsPage />} />
          </Route>
          {/* 404 inside the protected layout. A logged-out visitor to an unknown URL is sent to login first. */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;