import type { CollectionConfig } from 'payload'

import { isStaff, publishedOrStaff } from '@/access'
import { siteUrl } from '@/lib/siteUrl'

const pageUrl = (slug?: string | null): string => `${siteUrl()}/${slug && slug !== 'home' ? slug : ''}?preview=true`

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    description: 'Free-form pages built from content blocks.',
    livePreview: { url: ({ data }) => pageUrl(data?.slug as string | undefined) },
    preview: (data) => pageUrl(data?.slug as string | undefined),
  },
  access: {
    read: publishedOrStaff,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  versions: {
    maxPerDoc: 25,
    drafts: { autosave: { interval: 800 }, schedulePublish: true },
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'Used in the page URL, e.g. "creative-output".' },
      hooks: {
        beforeValidate: [
          ({ value }) =>
            typeof value === 'string'
              ? value
                  .toLowerCase()
                  .trim()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/^-+|-+$/g, '')
              : value,
        ],
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: [
        {
          slug: 'richText',
          labels: { singular: 'Rich text', plural: 'Rich text' },
          fields: [{ name: 'content', type: 'richText', required: true }],
        },
      ],
    },
  ],
}
