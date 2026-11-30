import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { inputClass, labelClass } from "../../components/ui/fieldStyles";
import { usePageTitle } from "../../hooks/usePageTitle";

interface PasswordValues {
  current: string;
  next: string;
  confirm: string;
}

// DAY 4 RECAP: validation is a pure function. Optional keys: only fields with a problem appear.
type PasswordErrors = Partial<Record<keyof PasswordValues, string>>;

function validate(values: PasswordValues): PasswordErrors {
  const errors: PasswordErrors = {};
  if (values.current === "") errors.current = "Enter your current password.";
  if (values.next.length < 8) errors.next = "Use at least 8 characters.";
  if (values.confirm !== values.next) errors.confirm = "The passwords do not match.";
  return errors;
}

const empty: PasswordValues = { current: "", next: "", confirm: "" };

function SecuritySettingsPage() {
  usePageTitle("Security settings");
  const [values, setValues] = useState<PasswordValues>(empty);
  const [errors, setErrors] = useState<PasswordErrors>({});
  const [done, setDone] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setDone(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return; // stop if anything is wrong
    setValues(empty); // clear the form
    setDone(true); // a real app would call the server here
  };

  // A small helper keeps the three fields from repeating their error markup
  const fields: { name: keyof PasswordValues; label: string }[] = [
    { name: "current", label: "Current password" },
    { name: "next", label: "New password" },
    { name: "confirm", label: "Confirm new password" },
  ];

  return (
    <Card className="p-6">
      <h2 className="text-base font-semibold">Change password</h2>
      <p className="text-sm text-slate-500">Use a long password you don't use anywhere else.</p>
      <form onSubmit={handleSubmit} noValidate className="mt-6 grid max-w-xl gap-5">
        {fields.map(({ name, label }) => (
          <div key={name}>
            <label htmlFor={name} className={labelClass}>{label}</label>
            <input
              id={name}
              name={name}
              type="password"
              value={values[name]}
              onChange={handleChange}
              autoComplete={name === "current" ? "current-password" : "new-password"}
              aria-invalid={errors[name] ? true : undefined}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
              className={inputClass}
            />
            {errors[name] && <p id={`${name}-error`} role="alert" className="mt-1 text-xs text-red-600">{errors[name]}</p>}
          </div>
        ))}
        <div className="flex items-center gap-3">
          <Button type="submit">Update password</Button>
          {done && <p role="status" className="text-sm text-emerald-600">Password updated (demo only).</p>}
        </div>
      </form>
    </Card>
  );
}

export default SecuritySettingsPage;