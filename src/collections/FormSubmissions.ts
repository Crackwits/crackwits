import type { CollectionConfig } from "payload";

import { isAdmin, isStaff } from "@/access";

/**
 * Project briefs sent from /briefus. Created only by the server route
 * (src/app/(frontend)/api/brief), never by the public API.
 */
export const FormSubmissions: CollectionConfig = {
  slug: "form-submissions",
  labels: { singular: "Brief", plural: "Briefs" },
  admin: {
    group: "Content",
    useAsTitle: "fullName",
    defaultColumns: ["fullName", "email", "status", "createdAt"],
    description: "Project briefs sent through the contact form. Personal data: delete when no longer needed.",
  },
  access: {
    create: () => false,
    read: isStaff,
    update: isStaff,
    delete: isAdmin,
  },
  timestamps: true,
  fields: [
    { name: "fullName", type: "text", required: true, maxLength: 120, admin: { readOnly: true } },
    { name: "email", type: "email", required: true, admin: { readOnly: true } },
    { name: "phone", type: "text", required: true, maxLength: 40, admin: { readOnly: true } },
    {
      name: "services",
      type: "array",
      labels: { singular: "Service", plural: "Services requested" },
      admin: { readOnly: true },
      fields: [{ name: "label", type: "text", required: true, maxLength: 80 }],
    },
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      required: true,
      options: [
        { label: "New", value: "new" },
        { label: "Contacted", value: "contacted" },
        { label: "Archived", value: "archived" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "emailed",
      type: "checkbox",
      defaultValue: false,
      admin: { position: "sidebar", readOnly: true, description: "Whether the team notification email was sent." },
    },
  ],
};
