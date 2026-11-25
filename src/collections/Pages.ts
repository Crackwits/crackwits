import type { Block, CollectionConfig } from 'payload'

import { isStaff, publishedOrStaff } from '@/access'
import { group, mediaField, slugField, textList, paragraphList } from '@/fields'
import { revalidateCollection, revalidateCollectionDelete } from '@/hooks/revalidate'
import { siteUrl } from '@/lib/siteUrl'

const captions = textList('captions', 'Image captions', {
  itemLabel: 'Caption',
  description: 'Short descriptions shown under the image, left to right.',
})

const figure = (name: string, required = true): ReturnType<typeof group> =>
  group(name, 'Figure', [
    mediaField('image', 'Image', { required }),
    captions,
    { name: 'threeColumns', type: 'checkbox', label: 'Three-column captions', defaultValue: false },
  ])

/** Blocks used by the editorial article layout (e.g. "Creative Output"). */
export const articleBlocks: Block[] = [
  {
    slug: 'articleHero',
    labels: { singular: 'Article hero', plural: 'Article heroes' },
    fields: [textList('titleLines', 'Title lines', { minRows: 1 }), figure('figure')],
  },
  {
    slug: 'articleIntro',
    labels: { singular: 'Article intro', plural: 'Article intros' },
    fields: [{ name: 'text', type: 'textarea', required: true }],
  },
  {
    slug: 'articleSection',
    labels: { singular: 'Article section', plural: 'Article sections' },
    fields: [
      {
        name: 'variant',
        type: 'select',
        required: true,
        options: [
          { label: 'Imagination', value: 'imagination' },
          { label: 'Behind the scenes', value: 'behind' },
          { label: 'Refinement', value: 'refinement' },
          { label: 'Purpose', value: 'purpose' },
        ],
        admin: { description: 'Selects the section styling.' },
      },
      textList('headingLines', 'Heading lines', { minRows: 1 }),
      paragraphList('paragraphs', 'Intro paragraphs'),
      {
        name: 'stories',
        type: 'array',
        labels: { singular: 'Story', plural: 'Stories' },
        admin: { description: 'Text + image pairs (used by "Behind the scenes").' },
        fields: [
          { name: 'reverse', type: 'checkbox', label: 'Image on the left', defaultValue: false },
          { name: 'heading', type: 'text', required: true },
          paragraphList('paragraphs', 'Paragraphs'),
          figure('figure'),
        ],
      },
      { ...figure('wideFigure', false), label: 'Wide figure (optional)' },
    ],
  },
  {
    slug: 'articleClosing',
    labels: { singular: 'Article closing', plural: 'Article closings' },
    fields: [
      textList('headingLines', 'Heading lines', { minRows: 1 }),
      { name: 'text', type: 'textarea', required: true },
      { name: 'caption', type: 'text' },
    ],
  },
  {
    slug: 'moreInsights',
    labels: { singular: 'More insights', plural: 'More insights' },
    fields: [
      { name: 'heading', type: 'text', required: true, defaultValue: 'More Insights' },
      {
        name: 'items',
        type: 'relationship',
        relationTo: 'insights',
        hasMany: true,
        maxRows: 2,
        label: 'Insights to feature',
      },
    ],
  },
  {
    slug: 'richText',
    labels: { singular: 'Rich text', plural: 'Rich text' },
    fields: [{ name: 'content', type: 'richText', required: true }],
  },
]

const pageUrl = (slug?: string | null): string => `${siteUrl()}/${slug && slug !== 'home' ? slug : ''}?preview=true`

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    description: 'Free-form pages built from content blocks (e.g. the Creative Output article).',
    livePreview: { url: ({ data }) => pageUrl(data?.slug as string | undefined) },
    preview: (data) => pageUrl(data?.slug as string | undefined),
  },
  access: {
    read: publishedOrStaff,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: {
    afterChange: [revalidateCollection('pages', (slug) => [`/${slug}`])],
    afterDelete: [revalidateCollectionDelete('pages', (slug) => [`/${slug}`])],
  },
  versions: {
    maxPerDoc: 25,
    drafts: { autosave: { interval: 800 }, schedulePublish: true },
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('Used in the page URL, e.g. "creative-output".'),
    { name: 'layout', type: 'blocks', blocks: articleBlocks },
  ],
}
