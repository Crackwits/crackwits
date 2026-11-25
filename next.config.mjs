import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Node server build (Payload needs a runtime). `standalone` keeps the Docker image small.
  output: 'standalone',
  trailingSlash: false,
}

export default withPayload(nextConfig)
