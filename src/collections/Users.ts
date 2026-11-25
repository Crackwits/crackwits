import type { CollectionConfig } from "payload";

import { adminFieldAccess, adminOrSelf, hasRole, isAdmin } from "@/access";
import { enforcePasswordPolicy } from "@/hooks/passwordPolicy";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "User", plural: "Users" },
  admin: {
    useAsTitle: "email",
    defaultColumns: ["name", "email", "roles"],
    group: "Users",
    description: "People who can sign in to this admin panel. Passwords need 12+ characters.",
  },
  auth: {
    tokenExpiration: 60 * 60 * 2, // sessions last 2 hours
    maxLoginAttempts: 5, // lock the account after 5 wrong passwords…
    lockTime: 10 * 60 * 1000, // …for 10 minutes
    // `httpOnly` is always on. Strict keeps the session cookie off cross-site requests.
    cookies: {
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
    },
  },
  hooks: { beforeValidate: [enforcePasswordPolicy] },
  access: {
    // Only people with a role may open the admin panel.
    admin: ({ req: { user } }) => hasRole(user, "admin", "editor"),
    create: isAdmin,
    read: adminOrSelf,
    update: adminOrSelf,
    delete: isAdmin,
    unlock: isAdmin,
  },
  fields: [
    { name: "name", type: "text", label: "Full name" },
    {
      name: "roles",
      type: "select",
      hasMany: true,
      required: true,
      defaultValue: ["editor"],
      saveToJWT: true,
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
      ],
      // Only admins may grant or change roles; a user cannot promote themselves.
      access: { create: adminFieldAccess, update: adminFieldAccess },
      admin: { description: "Admins manage users and settings. Editors manage content." },
    },
  ],
};
