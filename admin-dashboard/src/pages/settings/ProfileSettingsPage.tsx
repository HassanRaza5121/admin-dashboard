import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { inputClass, labelClass } from "../../components/ui/fieldStyles";
import { usePageTitle } from "../../hooks/usePageTitle";

interface ProfileValues {
  name: string;
  email: string;
  bio: string;
}

const initialValues: ProfileValues = { name: "Admin User", email: "admin@example.com", bio: "Responsible for managing users and settings." };

function ProfileSettingsPage() {
  usePageTitle("Profile settings");
  // DAY 4 RECAP: one state object for the controlled fields
  const [values, setValues] = useState<ProfileValues>(initialValues);
  const [saved, setSaved] = useState(false);

  // DAY 5 RECAP: a timer WITH cleanup hides the "Saved" message after 3 seconds
  useEffect(() => {
    if (!saved) return;
    const timer = setTimeout(() => setSaved(false), 3000);
    return () => clearTimeout(timer);
  }, [saved]);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value })); // DAY 3 RECAP: copy, then replace one field
    setSaved(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // DAY 4 RECAP: stop the page reload
    setSaved(true); // a real app would send the values to a server here
  };

  return (
    <Card className="p-6">
      <h2 className="text-base font-semibold">Profile</h2>
      <p className="text-sm text-slate-500">This information is shown to your teammates.</p>
      <form onSubmit={handleSubmit} className="mt-6 grid max-w-xl gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>Full name</label>
          <input id="name" name="name" value={values.name} onChange={handleChange} className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" value={values.email} onChange={handleChange} className={inputClass} />
        </div>
        <div>
          <label htmlFor="bio" className={labelClass}>Bio</label>
          <textarea id="bio" name="bio" rows={4} value={values.bio} onChange={handleChange} className={inputClass} />
        </div>
        <div className="flex items-center gap-3">
          <Button type="submit">Save changes</Button>
          {saved && <p role="status" className="text-sm text-emerald-600">Changes saved (demo only).</p>}
        </div>
      </form>
    </Card>
  );
}

export default ProfileSettingsPage;