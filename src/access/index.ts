import type { Access, FieldAccess } from "payload";

import type { User } from "@/payload-types";

type Role = NonNullable<User["roles"]>[number];

export const hasRole = (user: unknown, ...roles: Role[]): boolean => {
  const userRoles = (user as Partial<User> | null | undefined)?.roles;
  return Array.isArray(userRoles) && roles.some((role) => userRoles.includes(role));
};

/** Signed-in user with the `admin` role. */
export const isAdmin: Access = ({ req: { user } }) => hasRole(user, "admin");

/** Signed-in user with the `admin` or `editor` role. */
export const isStaff: Access = ({ req: { user } }) => hasRole(user, "admin", "editor");

/** Staff see everything; the public only sees published documents. */
export const publishedOrStaff: Access = ({ req: { user } }) => {
  if (hasRole(user, "admin", "editor")) return true;
  return { _status: { equals: "published" } };
};

/** Admins can touch any user; everyone else only their own record. */
export const adminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false;
  if (hasRole(user, "admin")) return true;
  return { id: { equals: user.id } };
};

export const adminFieldAccess: FieldAccess = ({ req: { user } }) => hasRole(user, "admin");
