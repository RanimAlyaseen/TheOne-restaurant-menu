# Railway deployment (approved by Ranim, 10 Dec 2026). Builds the prerendered
# static site and serves dist/ with Caddy, applying the same headers as
# public/_headers.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm run check:dist

FROM caddy:2-alpine
COPY --from=build /app/dist /srv
COPY deploy/railway/Caddyfile /etc/caddy/Caddyfile
