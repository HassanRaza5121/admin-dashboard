import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Navigate, useLocation } from "react-router";
import Button from "../components/ui/Button";
import { inputClass, labelClass } from "../components/ui/fieldStyles";
import { DEMO_EMAIL, DEMO_PASSWORD, DEMO_USER } from "../data/demoAccount";
import { usePageTitle } from "../hooks/usePageTitle";
import type { AuthUser } from "../types/auth";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface LoginErrors {
  email?: string;
  password?: string;
  form?: string; // a problem with the whole form, such as wrong credentials
}

interface LoginPageProps {
  user: AuthUser | null; // already logged in?
  onLogin: (user: AuthUser) => void; // DAY 2 RECAP: a function prop; App stores the user
}

// SAFE redirect target. location.state can hold anything, so we check it. We only accept paths
// inside this site ("/users", never "//evil.com"), which blocks "open redirect" tricks.
function getRedirectTarget(state: unknown): string {
  if (typeof state === "object" && state !== null && "from" in state) {
    const from = state.from;
    if (typeof from === "string" && from.startsWith("/") && !from.startsWith("//")) return from;
  }
  return "/"; // the default landing page
}

function LoginPage({ user, onLogin }: LoginPageProps) {
  usePageTitle("Sign in");
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});

  // Already logged in (including the moment AFTER a successful login): leave this page.
  // NEW IN DAY 6: a declarative redirect with <Navigate>. After login we do NOT also call navigate():
  // two redirects at once could race, and the wrong one could win. One mechanism, no race.
  // (Rules of Hooks: every hook above this line has already run.)
  if (user !== null) {
    return <Navigate to={getRedirectTarget(location.state)} replace />;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // 1. Field checks
    const found: LoginErrors = {};
    if (email.trim() === "") found.email = "Enter your email.";
    else if (!EMAIL_PATTERN.test(email.trim())) found.email = "Enter a valid email address.";
    if (password === "") found.password = "Enter your password.";
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    // 2. Credentials check (demo only). We deliberately don't say WHICH of the two was wrong.
    if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      setErrors({ form: "Incorrect email or password." });
      return;
    }

    setErrors({});
    onLogin(DEMO_USER); // App saves the session; the Navigate above then redirects
  };

  const fillDemo = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setErrors({});
  };

  return (
    // Two columns on large screens: a brand panel and the form. Phones show only the form.
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-linear-to-br from-indigo-600 via-indigo-700 to-slate-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-white/15 font-bold">A</span>
          <span className="text-lg font-semibold">Admin</span>
        </div>
        <div>
          <h2 className="text-4xl font-bold leading-tight tracking-tight">Manage your team in one place.</h2>
          <p className="mt-4 max-w-md text-indigo-100">Review users, update settings and keep an eye on your workspace, all from a single dashboard.</p>
        </div>
        <p className="text-sm text-indigo-200">Demo project built with React and React Router.</p>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold tracking-tight">Sign in</h1>
          <p className="mt-1 text-sm text-slate-600">Use the demo account to explore the dashboard.</p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-5">
            {errors.form && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{errors.form}</p>}

            <div>
              <label htmlFor="email" className={labelClass}>Email</label>
              <input
                id="email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={inputClass}
              />
              {errors.email && <p id="email-error" role="alert" className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className={labelClass}>Password</label>
                {/* aria-pressed tells screen readers this is a toggle button */}
                <button type="button" onClick={() => setShowPassword((shown) => !shown)} aria-pressed={showPassword} className="mb-1 text-xs font-medium text-indigo-600 hover:underline">
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(event: ChangeEvent<HTMLInputElement>) => setPassword(event.target.value)}
                aria-invalid={errors.password ? true : undefined}
                aria-describedby={errors.password ? "password-error" : undefined}
                className={inputClass}
              />
              {errors.password && <p id="password-error" role="alert" className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </div>

            <Button type="submit">Sign in</Button>
          </form>

          <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
            <p className="font-medium text-slate-900">Demo account</p>
            <p className="mt-1 text-slate-600">Email: {DEMO_EMAIL}</p>
            <p className="text-slate-600">Password: {DEMO_PASSWORD}</p>
            <button type="button" onClick={fillDemo} className="mt-3 text-sm font-medium text-indigo-600 hover:underline">Fill in the demo account</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;