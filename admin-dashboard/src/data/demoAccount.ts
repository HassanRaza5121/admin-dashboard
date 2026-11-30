import type { AuthUser } from "../types/auth";

// DEMO ONLY. Real passwords never live in front-end code: everyone who visits can read it.
export const DEMO_EMAIL = "admin@example.com";
export const DEMO_PASSWORD = "demo1234";
export const DEMO_USER: AuthUser = { name: "Admin User", email: DEMO_EMAIL };