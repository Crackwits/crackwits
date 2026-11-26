import type { ArrayField, Condition, Field, GroupField, UploadField } from "payload";

/** A list of short text lines, e.g. the lines of a headline. Stored as `[{ text }]`. */
export const textList = (
  name: string,
  label: string,
  options: { description?: string; minRows?: number; maxRows?: number; itemLabel?: string } = {},
): ArrayField => ({
  name,
  label,
  type: "array",
  minRows: options.minRows,
  maxRows: options.maxRows,
  labels: { singular: options.itemLabel ?? "Line", plural: `${options.itemLabel ?? "Line"}s` },
  admin: { description: options.description, initCollapsed: false },
  fields: [{ name: "text", type: "text", required: true, label: options.itemLabel ?? "Line" }],
});

/** A list of paragraphs. Stored as `[{ text }]`. */
export const paragraphList = (name: string, label: string, description?: string): ArrayField => ({
  name,
  label,
  type: "array",
  labels: { singular: "Paragraph", plural: "Paragraphs" },
  admin: { description },
  fields: [{ name: "text", type: "textarea", required: true, label: "Paragraph" }],
});

export const mediaField = (
  name: string,
  label: string,
  options: { required?: boolean; description?: string; condition?: Condition } = {},
): UploadField => ({
  name,
  label,
  type: "upload",
  relationTo: "media",
  required: options.required,
  admin: { description: options.description, condition: options.condition },
});

export const orderField: Field = {
  name: "order",
  type: "number",
  label: "Sort order",
  defaultValue: 0,
  index: true,
  admin: { position: "sidebar", description: "Lower numbers appear first." },
};

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const slugField = (
  description = "Used in the page URL.",
  options: { notNullInDatabase?: boolean } = {},
): Field => ({
  name: "slug",
  type: "text",
  // `notNullInDatabase: false` lets existing rows be migrated; the admin still demands a slug.
  required: options.notNullInDatabase ?? true,
  validate:
    options.notNullInDatabase === false
      ? (value: unknown) => (typeof value === "string" && value.length > 0) || "A URL slug is required."
      : undefined,
  unique: true,
  index: true,
  admin: { position: "sidebar", description },
  hooks: {
    beforeValidate: [({ value }) => (typeof value === "string" ? slugify(value) : value)],
  },
});

export const group = (name: string, label: string, fields: Field[], description?: string): GroupField => ({
  name,
  label,
  type: "group",
  admin: { description },
  fields,
});
