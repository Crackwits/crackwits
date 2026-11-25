import type { CollectionConfig } from "payload";

import { isStaff, publishedOrStaff } from "@/access";
import { mediaField, orderField, slugField, textList, paragraphList } from "@/fields";
import { revalidateCollection, revalidateCollectionDelete } from "@/hooks/revalidate";

const publicRead = { read: () => true, create: isStaff, update: isStaff, delete: isStaff } as const;

const hooks = (tag: string, pathFor?: (slug: string) => string[]): CollectionConfig["hooks"] => ({
  afterChange: [revalidateCollection(tag)],
  afterDelete: [revalidateCollectionDelete(tag, pathFor)],
});

export const TeamMembers: CollectionConfig = {
  slug: "team-members",
  labels: { singular: "Team member", plural: "Team members" },
  admin: {
    group: "Content",
    useAsTitle: "name",
    defaultColumns: ["name", "role", "group", "order"],
    description: "People shown on the About page: lead team portraits and the team table.",
  },
  access: publicRead,
  hooks: hooks("team-members"),
  defaultSort: "order",
  fields: [
    { name: "name", type: "text", required: true },
    { name: "role", type: "text", required: true },
    {
      name: "nickname",
      type: "text",
      label: "Notable (nickname)",
      admin: { description: 'Shown in the "Notable" column. Leave empty for lead team.' },
    },
    {
      name: "group",
      type: "select",
      required: true,
      defaultValue: "team",
      options: [
        { label: "Lead team (portrait cards)", value: "lead" },
        { label: "Team (table rows)", value: "team" },
      ],
      admin: { position: "sidebar" },
    },
    mediaField("photo", "Portrait", { required: true }),
    orderField,
  ],
};

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  labels: { singular: "Testimonial", plural: "Testimonials" },
  admin: {
    group: "Content",
    useAsTitle: "name",
    defaultColumns: ["name", "role", "order"],
    description: "Client quotes shown on the home page.",
  },
  access: publicRead,
  hooks: hooks("testimonials"),
  defaultSort: "order",
  fields: [
    { name: "quote", type: "textarea", required: true },
    { name: "name", type: "text", required: true },
    { name: "role", type: "text", required: true, admin: { description: 'e.g. "Founder at MYLK MA\'AM".' } },
    orderField,
  ],
};

export const Services: CollectionConfig = {
  slug: "services",
  labels: { singular: "Service", plural: "Services" },
  admin: {
    group: "Content",
    useAsTitle: "title",
    defaultColumns: ["title", "order"],
    description: "The five service areas on the home and Services pages. Numbering follows the sort order.",
  },
  access: publicRead,
  hooks: hooks("services"),
  defaultSort: "order",
  fields: [
    { name: "title", type: "text", required: true },
    { name: "description", type: "textarea", required: true, admin: { description: "Shown on the Services page." } },
    textList("tags", "Service tags", {
      itemLabel: "Tag",
      description: "Short capability labels (also shown on the home page).",
    }),
    mediaField("video", "Preview video", { required: true, description: "Short looping MP4." }),
    orderField,
  ],
};

export const Industries: CollectionConfig = {
  slug: "industries",
  labels: { singular: "Industry", plural: "Industries" },
  admin: {
    group: "Content",
    useAsTitle: "name",
    defaultColumns: ["name", "order"],
    description: '"Industries We Like to Work In" list on the Services page.',
  },
  access: publicRead,
  hooks: hooks("industries"),
  defaultSort: "order",
  fields: [
    { name: "name", type: "text", required: true },
    mediaField("image", "Image", { required: true }),
    orderField,
  ],
};

export const Partners: CollectionConfig = {
  slug: "partners",
  labels: { singular: "Partner", plural: "Partners" },
  admin: {
    group: "Content",
    useAsTitle: "name",
    defaultColumns: ["name", "order"],
    description: "Logos in the home page partner marquee.",
  },
  access: publicRead,
  hooks: hooks("partners"),
  defaultSort: "order",
  fields: [
    { name: "name", type: "text", required: true },
    mediaField("logo", "Logo (SVG)", { required: true }),
    {
      type: "row",
      fields: [
        { name: "width", type: "number", required: true, admin: { description: "Display width in px." } },
        { name: "height", type: "number", required: true, admin: { description: "Display height in px." } },
      ],
    },
    orderField,
  ],
};

export const Insights: CollectionConfig = {
  slug: "insights",
  labels: { singular: "Insight", plural: "Insights" },
  admin: {
    group: "Content",
    useAsTitle: "title",
    defaultColumns: ["title", "category", "_status", "order"],
    description: "Articles listed on the Insights page (internal pages or external links).",
  },
  access: {
    read: publishedOrStaff,
    readVersions: isStaff,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: hooks("insights"),
  versions: { maxPerDoc: 15, drafts: { autosave: { interval: 800 } } },
  defaultSort: "order",
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "category",
      type: "text",
      required: true,
      admin: { description: "Matches the filter buttons, e.g. Finance, Entertainment." },
    },
    mediaField("image", "Cover image", { required: true }),
    {
      name: "href",
      type: "text",
      required: true,
      admin: { description: "Internal path (e.g. /creative-output) or full external URL (https://…)." },
    },
    orderField,
  ],
};

export const LegalPages: CollectionConfig = {
  slug: "legal-pages",
  labels: { singular: "Legal page", plural: "Legal pages" },
  admin: {
    group: "Content",
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "updatedAt"],
    description: "Privacy Policy, Terms & Conditions and Cookies Policy.",
  },
  access: publicRead,
  hooks: hooks("legal-pages", (slug) => [`/${slug}`]),
  fields: [
    { name: "title", type: "text", required: true },
    slugField('Public URL, e.g. "privacy-policy".'),
    {
      name: "updated",
      type: "text",
      label: "Last updated",
      admin: { description: 'Free text, e.g. "Last updated: 1 March 2025".' },
    },
    { name: "intro", type: "textarea" },
    {
      name: "sections",
      type: "array",
      labels: { singular: "Section", plural: "Sections" },
      fields: [
        { name: "heading", type: "text", required: true },
        paragraphList("paragraphs", "Paragraphs"),
        textList("bullets", "Bullet list", { itemLabel: "Bullet" }),
        { name: "compactBullets", type: "checkbox", label: "Use compact bullet style", defaultValue: false },
        { name: "subheading", type: "text" },
        textList("subBullets", "Sub-bullets", { itemLabel: "Bullet" }),
        {
          name: "table",
          type: "group",
          label: "Table",
          fields: [
            textList("columns", "Column headings", { itemLabel: "Column" }),
            {
              name: "rows",
              type: "array",
              labels: { singular: "Row", plural: "Rows" },
              fields: [textList("cells", "Cells", { itemLabel: "Cell" })],
            },
          ],
        },
      ],
    },
  ],
};
