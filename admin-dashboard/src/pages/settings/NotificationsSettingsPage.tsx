import { useState } from "react";
import Card from "../../components/ui/Card";
import Toggle from "../../components/ui/Toggle";
import { usePageTitle } from "../../hooks/usePageTitle";

type PreferenceKey = "newUser" | "weekly" | "security";

function NotificationsSettingsPage() {
  usePageTitle("Notification settings");
  // DAY 2 RECAP: Record<Key, boolean> forces a value for every preference
  const [preferences, setPreferences] = useState<Record<PreferenceKey, boolean>>({ newUser: true, weekly: false, security: true });

  const set = (key: PreferenceKey, value: boolean) => {
    setPreferences((previous) => ({ ...previous, [key]: value })); // DAY 3 RECAP: a NEW object
  };

  return (
    <Card className="p-6">
      <h2 className="text-base font-semibold">Email notifications</h2>
      <div className="mt-2 max-w-xl divide-y divide-slate-100">
        <Toggle label="New user signups" description="Get an email when someone joins the workspace." checked={preferences.newUser} onChange={(value) => set("newUser", value)} />
        <Toggle label="Weekly summary" description="A digest of activity, every Monday." checked={preferences.weekly} onChange={(value) => set("weekly", value)} />
        <Toggle label="Security alerts" description="Important notices about your account." checked={preferences.security} onChange={(value) => set("security", value)} />
      </div>
    </Card>
  );
}

export default NotificationsSettingsPage;