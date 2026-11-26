import { lexicalEditor, UploadFeature } from "@payloadcms/richtext-lexical";
import type { CollectionConfig } from "payload";

import { isStaff, publishedOrStaff } from "@/access";
import { articleBlocks } from "@/blocks/ArticleBlocks";
import { mediaField, orderField, slugField } from "@/fields";
import { revalidateCollection, revalidateCollectionDelete } from "@/hooks/revalidate";

/** Rich text for article bodies: the defaults, with images that can carry a caption. */
const articleEditor = lexicalEditor({
  features: ({ defaultFeatures }) => [
    ...defaultFeatures.filter((feature) => feature.key !== "upload"),
    UploadFeature({ collections: { media: { fields: [{ name: "caption", type: "text", label: "Caption" }] } } }),
  ],
});

const pathFor = (slug: string) => [`/insights/${slug}`, "/insights"];

export const Insights: CollectionConfig = {
  slug: "insights",
  labels: { singular: "Insight", plural: "Insights" },
  admin: {
    group: "Content",
    useAsTitle: "title",
    defaultColumns: ["title", "category", "publishedDate", "_status", "order"],
    description:
      "Articles listed on the Insights page. Each one has its own page at /insights/<slug>, written here or built from a Pages layout.",
  },
  access: {
    read: publishedOrStaff,
    readVersions: isStaff,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: {
    afterChange: [revalidateCollection("insights", pathFor)],
    afterDelete: [revalidateCollectionDelete("insights", pathFor)],
  },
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
    slugField("The article lives at /insights/<slug>.", { notNullInDatabase: false }),
    {
      name: "publishedDate",
      type: "date",
      label: "Date",
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" },
        description: "Shown on the card and the article. Leave empty if unknown.",
      },
    },
    {
      name: "excerpt",
      type: "textarea",
      maxLength: 320,
      admin: { description: "Short teaser shown on the Insights card." },
    },
    mediaField("image", "Card image", { required: true, description: "Shown on the Insights page." }),
    {
      type: "tabs",
      tabs: [
        {
          label: "Article",
          fields: [
            mediaField("heroImage", "Hero image", { description: "Large image at the top of the article (optional)." }),
            { name: "heroCaption", type: "text", label: "Hero caption" },
            {
              name: "body",
              type: "richText",
              editor: articleEditor,
              admin: { description: "Headings, paragraphs, quotes, lists and images, in reading order." },
            },
            {
              name: "href",
              type: "text",
              label: "Original article URL",
              admin: {
                description:
                  'Optional. Adds a "Read original" link at the bottom of the article (e.g. the Medium post).',
              },
            },
          ],
        },
        {
          label: "Editorial layout",
          fields: [
            {
              name: "layout",
              type: "blocks",
              label: "Editorial layout",
              blocks: articleBlocks,
              admin: {
                description:
                  "For long editorial pieces built from blocks (hero, intro, sections with captioned figures, closing), like Creative Output. When this has blocks it replaces the Article tab.",
              },
            },
          ],
        },
      ],
    },
    orderField,
  ],
};
