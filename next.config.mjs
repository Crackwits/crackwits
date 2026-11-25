import { withPayload } from '@payloadcms/next/withPayload'

/** Hostname of the public media bucket/CDN, so `next/image` may optimise files served from it. */
const mediaRemotePatterns = (() => {
  const base = process.env.S3_PUBLIC_URL
  if (!base) return []
  const { protocol, hostname, port } = new URL(base)
  return [{ protocol: protocol.replace(':', ''), hostname, port }]
})()

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Node server build (Payload needs a runtime). `standalone` keeps the Docker image small.
  output: 'standalone',
  trailingSlash: false,
  images: { remotePatterns: mediaRemotePatterns },
}

export default withPayload(nextConfig)
