import path from 'path'
import { fileURLToPath } from 'url'

import { postgresAdapter } from '@payloadcms/db-postgres'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { isAdmin, isStaff } from './access'
import { CaseStudies } from './collections/CaseStudies'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Industries, Insights, LegalPages, Partners, Services, TeamMembers, Testimonials } from './collections/simple'
import { Users } from './collections/Users'
import { allGlobals } from './globals'
import { siteUrl } from './lib/siteUrl'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const required = (name: string): string => {
  const value = process.env[name]
  if (!value) throw new Error(`Missing required environment variable: ${name}`)
  return value
}

const origin = siteUrl()
const s3Enabled = Boolean(process.env.S3_BUCKET)

export default buildConfig({
  secret: required('PAYLOAD_SECRET'),
  serverURL: origin,
  cors: [origin],
  csrf: [origin],
  graphQL: { disable: true },
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: ' — Crackwits CMS',
      description: 'Manage the Crackwits website: case studies, team, services and settings.',
      icons: [
        { rel: 'icon', type: 'image/png', url: '/icon-light.png', media: '(prefers-color-scheme: light)' },
        { rel: 'icon', type: 'image/png', url: '/icon-dark.png', media: '(prefers-color-scheme: dark)' },
        { rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' },
        { rel: 'apple-touch-icon', url: '/apple-touch-icon.png' },
      ],
      openGraph: {
        siteName: 'Crackwits CMS',
        title: 'Crackwits CMS',
        description: 'Manage the Crackwits website.',
        images: [{ url: '/admin-og.png', width: 1200, height: 630, alt: 'Crackwits' }],
      },
    },
    components: {
      graphics: { Logo: '/components/admin/Logo', Icon: '/components/admin/Icon' },
      beforeLogin: ['/components/admin/BeforeLogin'],
      afterLogin: ['/components/admin/AfterLogin'],
      beforeDashboard: ['/components/admin/BeforeDashboard'],
      actions: ['/components/admin/ViewSite'],
    },
    livePreview: {
      collections: [Pages.slug, CaseStudies.slug],
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 812 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  // Order sets the sidebar order: Content, Media, then Users (the redirects plugin adds Settings).
  collections: [
    Pages,
    CaseStudies,
    Insights,
    Services,
    Industries,
    Partners,
    Testimonials,
    TeamMembers,
    LegalPages,
    Media,
    Users,
  ],
  globals: allGlobals,
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: { connectionString: required('DATABASE_URI') },
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  upload: { limits: { fileSize: 25 * 1024 * 1024 } },
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  plugins: [
    seoPlugin({
      collections: [Pages.slug, CaseStudies.slug, Insights.slug],
      globals: ['home', 'about', 'work-page', 'services-page', 'insights-page', 'brief-form'],
      uploadsCollection: Media.slug,
      tabbedUI: true,
      generateTitle: ({ doc }) => (doc?.title ? `${doc.title} — Crackwits` : 'Crackwits'),
    }),
    redirectsPlugin({
      collections: [Pages.slug, CaseStudies.slug],
      overrides: {
        admin: { group: 'Settings', description: 'Send old URLs to new ones.' },
        access: { read: () => true, create: isStaff, update: isStaff, delete: isAdmin },
      },
    }),
    s3Storage({
      enabled: s3Enabled,
      collections: {
        media: {
          // Files are served straight from the bucket's public URL (R2 custom domain / public bucket).
          disablePayloadAccessControl: true,
          generateFileURL: ({ filename, prefix }) =>
            `${required('S3_PUBLIC_URL').replace(/\/+$/, '')}/${[prefix, filename].filter(Boolean).join('/')}`,
        },
      },
      bucket: process.env.S3_BUCKET ?? '',
      config: {
        endpoint: process.env.S3_ENDPOINT,
        region: process.env.S3_REGION ?? 'auto',
        forcePathStyle: true,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID ?? '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY ?? '',
        },
      },
    }),
  ],
})
