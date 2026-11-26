import type { CollectionConfig } from "payload";

import { isStaff, publishedOrStaff } from "@/access";
import { articleBlocks } from "@/blocks/ArticleBlocks";
import { slugField } from "@/fields";
import { revalidateCollection, revalidateCollectionDelete } from "@/hooks/revalidate";
import { previewUrl } from "@/utilities/previewUrl";

const pageUrl = (slug?: string | null): string => previewUrl(`/${slug ?? ""}`);

export const Pages: CollectionConfig = {
  slug: "pages",
  labels: { singular: "Page", plural: "Pages" },
  admin: {
    group: "Content",
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status", "updatedAt"],
    description:
      "Standalone pages built from content blocks, served at /<slug>. Insight articles are managed under Insights.",
    livePreview: { url: ({ data }) => pageUrl(data?.slug as string | undefined) },
    preview: (data) => pageUrl(data?.slug as string | undefined),
  },
  access: {
    read: publishedOrStaff,
    readVersions: isStaff,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: {
    afterChange: [revalidateCollection("pages", (slug) => [`/${slug}`])],
    afterDelete: [revalidateCollectionDelete("pages", (slug) => [`/${slug}`])],
  },
  versions: {
    maxPerDoc: 25,
    drafts: { autosave: { interval: 800 }, schedulePublish: true },
  },
  fields: [
    { name: "title", type: "text", required: true },
    slugField('Used in the page URL, e.g. "creative-output".'),
    { name: "layout", type: "blocks", blocks: articleBlocks },
  ],
};
