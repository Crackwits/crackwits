import type { Block } from "payload";

import { mediaField, textList } from "@/fields";

const altOverride = {
  name: "alt",
  type: "text",
  label: "Alt text (optional)",
  admin: { description: "Describes this use of the image. Leave empty to use the media file's own alt text." },
} as const;

export const aiFlag = {
  name: "ai",
  type: "checkbox",
  label: "AI-generated placeholder",
  defaultValue: false,
  admin: { description: 'Shows an "AI placeholder" tag while draft markers are on.' },
} as const;

export const caseMediaBlocks: Block[] = [
  {
    slug: "image",
    labels: { singular: "Image", plural: "Images" },
    fields: [mediaField("image", "Image", { required: true }), altOverride, aiFlag],
  },
  {
    slug: "browser",
    labels: { singular: "Website mockup", plural: "Website mockups" },
    fields: [
      mediaField("image", "Hero image", { required: true }),
      altOverride,
      { name: "url", type: "text", required: true, admin: { description: "Shown in the browser bar." } },
      textList("nav", "Navigation labels", { itemLabel: "Item" }),
      { name: "headline", type: "text", required: true },
      { name: "cta", type: "text", required: true, label: "Button label" },
      aiFlag,
    ],
  },
  {
    slug: "phone",
    labels: { singular: "Social post mockup", plural: "Social post mockups" },
    fields: [
      mediaField("image", "Post image", { required: true }),
      altOverride,
      { name: "handle", type: "text", required: true },
      { name: "caption", type: "textarea", required: true },
      aiFlag,
    ],
  },
  {
    slug: "poster",
    labels: { singular: "Brand poster", plural: "Brand posters" },
    fields: [
      { name: "alt", type: "text", required: true, label: "Alt text" },
      { name: "line", type: "text", required: true, label: "Poster line" },
    ],
  },
];
