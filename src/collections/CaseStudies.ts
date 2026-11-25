import type { Block, CollectionConfig } from 'payload'

import { isStaff, publishedOrStaff } from '@/access'
import { group, mediaField, orderField, paragraphList, slugField, textList } from '@/fields'
import { revalidateCollection, revalidateCollectionDelete } from '@/hooks/revalidate'
import { previewUrl } from '@/lib/previewUrl'

export const CATEGORIES = [
  'F&B',
  'ENTERTAINMENT',
  'FINANCE',
  'REAL ESTATE',
  'INDUSTRIAL',
  'HEALTHCARE',
  'RETAIL',
  'HOME SERVICES',
] as const

export const TYPEFACES = [
  'Montserrat',
  'Playfair Display',
  'DM Serif Display',
  'Cormorant Garamond',
  'Fraunces',
  'Space Grotesk',
  'Syne',
  'Manrope',
  'Archivo Black',
  'Unbounded',
  'Outfit',
  'Bricolage Grotesque',
  'IBM Plex Sans Arabic',
] as const

export const PATTERNS = ['stripes', 'dots', 'grid', 'arcs', 'waves', 'diagonal'] as const

const altOverride = {
  name: 'alt',
  type: 'text',
  label: 'Alt text (optional)',
  admin: { description: "Describes this use of the image. Leave empty to use the media file's own alt text." },
} as const

const aiFlag = {
  name: 'ai',
  type: 'checkbox',
  label: 'AI-generated placeholder',
  defaultValue: false,
  admin: { description: 'Shows an "AI placeholder" tag while draft markers are on.' },
} as const

const mediaBlocks: Block[] = [
  {
    slug: 'image',
    labels: { singular: 'Image', plural: 'Images' },
    fields: [mediaField('image', 'Image', { required: true }), altOverride, aiFlag],
  },
  {
    slug: 'browser',
    labels: { singular: 'Website mockup', plural: 'Website mockups' },
    fields: [
      mediaField('image', 'Hero image', { required: true }),
      altOverride,
      { name: 'url', type: 'text', required: true, admin: { description: 'Shown in the browser bar.' } },
      textList('nav', 'Navigation labels', { itemLabel: 'Item' }),
      { name: 'headline', type: 'text', required: true },
      { name: 'cta', type: 'text', required: true, label: 'Button label' },
      aiFlag,
    ],
  },
  {
    slug: 'phone',
    labels: { singular: 'Social post mockup', plural: 'Social post mockups' },
    fields: [
      mediaField('image', 'Post image', { required: true }),
      altOverride,
      { name: 'handle', type: 'text', required: true },
      { name: 'caption', type: 'textarea', required: true },
      aiFlag,
    ],
  },
  {
    slug: 'poster',
    labels: { singular: 'Brand poster', plural: 'Brand posters' },
    fields: [
      { name: 'alt', type: 'text', required: true, label: 'Alt text' },
      { name: 'line', type: 'text', required: true, label: 'Poster line' },
    ],
  },
]

const previewPath = (slug?: string | null): string => previewUrl(`/work/${slug ?? ''}`)

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  labels: { singular: 'Case study', plural: 'Case studies' },
  admin: {
    group: 'Content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'needsReview', '_status', 'order'],
    description: 'One entry per brand. Powers the Work grid and each /work/<slug> page.',
    livePreview: { url: ({ data }) => previewPath(data?.slug as string | undefined) },
    preview: (data) => previewPath(data?.slug as string | undefined),
  },
  access: { read: publishedOrStaff, readVersions: isStaff, create: isStaff, update: isStaff, delete: isStaff },
  hooks: {
    afterChange: [revalidateCollection('case-studies', (slug) => [`/work/${slug}`, '/work', '/'])],
    afterDelete: [revalidateCollectionDelete('case-studies', (slug) => [`/work/${slug}`, '/work', '/'])],
  },
  versions: { maxPerDoc: 25, drafts: { autosave: { interval: 800 }, schedulePublish: true } },
  defaultSort: 'order',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Overview',
          fields: [
            { name: 'name', type: 'text', required: true, admin: { description: 'Brand name as it should appear, e.g. "RAWBANK".' } },
            { name: 'category', type: 'select', required: true, options: [...CATEGORIES], admin: { description: 'Drives the Work page filters.' } },
            { name: 'subtitle', type: 'text', required: true, admin: { description: 'One-line summary under the title.' } },
            mediaField('thumbnail', 'Work grid thumbnail', { required: true, description: '1348×1000 recommended. Used on /work and "More Work".' }),
            mediaField('hoverImage', 'Work grid hover image', { required: true, description: 'Cross-fades in when the card is hovered; usually the case study cover.' }),
            group('cover', 'Cover (banner)', [mediaField('image', 'Image', { required: true }), aiFlag]),
            paragraphList('overview', 'Overview paragraphs', 'Three short paragraphs: background, need, what CRACKWITS did.'),
            textList('services', 'Services provided', { itemLabel: 'Service' }),
            {
              name: 'stats',
              type: 'array',
              labels: { singular: 'Stat', plural: 'Stats' },
              admin: { description: 'Leave "Value" empty to show an em dash until a verified figure exists.' },
              fields: [
                { name: 'value', type: 'number' },
                { name: 'decimals', type: 'number', defaultValue: 0 },
                { name: 'suffix', type: 'text', admin: { description: 'e.g. "%" or "k".' } },
                { name: 'label', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          label: 'Brand board',
          fields: [
            group('brandBoard', 'Brand board', [
              {
                name: 'kind',
                type: 'select',
                required: true,
                defaultValue: 'tokens',
                options: [
                  { label: 'Built from brand tokens (palette, typeface…)', value: 'tokens' },
                  { label: 'Uploaded image', value: 'image' },
                ],
              },
              mediaField('image', 'Board image', { condition: (_, sibling) => sibling?.kind === 'image' }),
              {
                name: 'tokens',
                type: 'group',
                label: 'Brand tokens',
                admin: { condition: (_, sibling) => sibling?.kind === 'tokens' },
                fields: [
                  { name: 'wordmark', type: 'text', required: true },
                  { name: 'typeface', type: 'select', required: true, options: [...TYPEFACES] },
                  {
                    name: 'palette',
                    type: 'array',
                    minRows: 1,
                    maxRows: 6,
                    labels: { singular: 'Colour', plural: 'Palette' },
                    admin: { description: 'Darkest / primary colour first.' },
                    fields: [
                      { name: 'name', type: 'text', required: true },
                      { name: 'hex', type: 'text', required: true, validate: (value: unknown) => (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value)) || 'Use a 6-digit hex colour such as #F4B000' },
                    ],
                  },
                  { name: 'line', type: 'text', required: true, label: 'Brand line' },
                  { name: 'pattern', type: 'select', required: true, options: [...PATTERNS] },
                  textList('voice', 'Voice keywords', { itemLabel: 'Keyword' }),
                  {
                    name: 'images',
                    type: 'array',
                    labels: { singular: 'Photo', plural: 'Board photos' },
                    maxRows: 2,
                    fields: [mediaField('image', 'Photo', { required: true })],
                  },
                ],
              },
            ]),
          ],
        },
        {
          label: 'Sections',
          fields: [
            {
              name: 'sections',
              type: 'array',
              labels: { singular: 'Section', plural: 'Sections' },
              fields: [
                {
                  name: 'layout',
                  type: 'select',
                  required: true,
                  defaultValue: 'feature',
                  options: [
                    { label: 'Lead: two images side by side', value: 'lead' },
                    { label: 'Feature: one full-width image', value: 'feature' },
                    { label: 'Duo: two portrait images', value: 'duo' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'titleLine1', type: 'text', required: true, label: 'Title, line 1' },
                    { name: 'titleLine2', type: 'text', required: true, label: 'Title, line 2' },
                  ],
                },
                paragraphList('body', 'Body paragraphs'),
                { name: 'media', type: 'blocks', blocks: mediaBlocks, labels: { singular: 'Media', plural: 'Media' } },
              ],
            },
          ],
        },
        {
          label: 'Outcome & related',
          fields: [
            { name: 'outcome', type: 'textarea', required: true },
            {
              name: 'more',
              type: 'relationship',
              relationTo: 'case-studies',
              hasMany: true,
              maxRows: 2,
              label: '"More Work" cards',
              admin: { description: 'Pick two other case studies.' },
            },
            {
              name: 'needsReview',
              type: 'checkbox',
              label: 'Draft content (needs review)',
              defaultValue: false,
              admin: {
                description:
                  'While ticked the page shows the small "Draft" badge and is hidden from search engines. Untick once copy and imagery are final.',
              },
            },
            textList('reviewNotes', 'Review notes', { itemLabel: 'Note', description: 'Assumptions made while drafting. Verify or replace each one.' }),
          ],
        },
      ],
    },
    slugField('Used in the URL: /work/<slug>.'),
    orderField,
  ],
}
