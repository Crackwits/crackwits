import type { CollectionConfig } from "payload";

import { isStaff } from "@/access";
import { generateBlurDataURL } from "@/hooks/blurDataURL";
import { stripImageMetadata } from "@/hooks/stripImageMetadata";
import { CMS_TAG, revalidateCollection } from "@/hooks/revalidate";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Media file", plural: "Media" },
  admin: {
    group: "Media",
    description: "Images, logos and short videos used across the site.",
    defaultColumns: ["filename", "alt", "mimeType", "updatedAt"],
  },
  access: {
    read: () => true,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: {
    beforeOperation: [stripImageMetadata],
    beforeChange: [generateBlurDataURL],
    afterChange: [revalidateCollection(CMS_TAG)],
  },
  upload: {
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif", "image/svg+xml", "video/mp4"],
    imageSizes: [
      { name: "thumbnail", width: 400 },
      { name: "card", width: 1348 },
      { name: "hero", width: 1920 },
      { name: "og", width: 1200, height: 630, position: "centre" },
    ],
    adminThumbnail: "thumbnail",
    focalPoint: true,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      admin: { description: 'Describe the image for screen-reader users, e.g. "RAWBANK mobile app on a phone".' },
    },
    { name: "caption", type: "text" },
    {
      name: "blurDataURL",
      type: "text",
      admin: { hidden: true, readOnly: true },
    },
  ],
};
