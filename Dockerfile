# syntax=docker/dockerfile:1.7
#
# Targets:
#   dev      Next.js dev server with hot reload (used by docker-compose.yml)
#   tools    Full source + dev dependencies for one-off commands: migrate, seed (docker-compose.prod.yml)
#   runner   Small production image: the standalone Next.js server (default)
#
# `next build` renders pages from the CMS, so the build needs the database and the real environment
# values. They are passed as a BuildKit *secret* (the .env file), never as build args, so nothing
# ends up in the image layers or `docker history`:
#
#   docker build --secret id=dotenv,src=.env -t crackwits .
#
# At runtime the same variables come from the container environment (see docker-compose.prod.yml).

ARG NODE_VERSION=20

FROM node:${NODE_VERSION}-bookworm-slim AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# ---- dependencies --------------------------------------------------------------------------------
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# ---- development ---------------------------------------------------------------------------------
FROM deps AS dev
ENV NODE_ENV=development
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]

# ---- one-off tools (seed, migrate) ---------------------------------------------------------------
FROM deps AS tools
COPY . .
# Safe default: apply database migrations. The seed is only ever run on purpose.
CMD ["npm", "run", "migrate"]

# ---- build -----------------------------------------------------------------------------------------
FROM deps AS builder
COPY . .
RUN --mount=type=secret,id=dotenv,target=/app/.env \
    npm run build

# ---- production image ------------------------------------------------------------------------------
FROM base AS runner
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN groupadd --system --gid 1001 nodejs && useradd --system --uid 1001 --gid nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Uploads land here when no S3/R2 bucket is configured. Mount a volume to keep them.
RUN mkdir -p /app/media && chown nextjs:nodejs /app/media
VOLUME ["/app/media"]

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/robots.txt').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
