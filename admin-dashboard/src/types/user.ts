export const roles =["admin", "editor", "viewer"]
export type Role=(typeof roles)[number];
export const statuses = ["active", "pending","suspended"] as const
export type Status = (typeof statuses)[number];
export interface User {
  id: string; // used in the URL: /users/3
  name: string;
  email: string;
  role: Role;
  status: Status;
  department: string;
  city: string;
  joinedAt: string; // "YYYY-MM-DD"
  lastActive: string; // "YYYY-MM-DD"
  bio: string;
}