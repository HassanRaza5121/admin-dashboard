import { readJSON, removeKey, writeJSON } from "./storage";
import type { AuthUser } from "../types/auth";

const SESSION_KEY = "admin-dashboard:session:v1"; // app name + version, to avoid clashes

// DAY 5 RECAP: a TYPE GUARD. We never trust what we read back from storage.
function isAuthUser(value: unknown): value is AuthUser {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return typeof item.name === "string" && typeof item.email === "string";
}

export function loadSession(): AuthUser | null {
  const saved = readJSON(SESSION_KEY);
  return isAuthUser(saved) ? saved : null;
}

export function saveSession(user: AuthUser): void {
  writeJSON(SESSION_KEY, user);
}

export function clearSession(): void {
  removeKey(SESSION_KEY);
}