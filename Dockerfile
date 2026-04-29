# syntax=docker/dockerfile:1.7
# Multi-stage build for Next.js 16 standalone output, deployable on Dokploy.

ARG NODE_VERSION=22-alpine

# 1. Install dependencies only when needed.
FROM node:${NODE_VERSION} AS deps
RUN apk add --no-cache libc6-compat
RUN npm install -g bun
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# 2. Build the application.
FROM node:${NODE_VERSION} AS builder
RUN npm install -g bun
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Public env vars baked at build time. Provide a placeholder so the build doesn't fail
# if not passed; Dokploy can override via build args. NEXT_PUBLIC_* vars are inlined.
ARG NEXT_PUBLIC_WORKOS_REDIRECT_URI=http://localhost:3000/callback
ENV NEXT_PUBLIC_WORKOS_REDIRECT_URI=${NEXT_PUBLIC_WORKOS_REDIRECT_URI}
ENV NEXT_TELEMETRY_DISABLED=1

RUN bun run build

# 3. Production runtime — minimal image.
FROM node:${NODE_VERSION} AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

CMD ["node", "server.js"]
