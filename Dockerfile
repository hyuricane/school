# ==========================================
# Stage 1: Build the Next.js static site
# ==========================================
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies based on package-lock.json
COPY package.json package-lock.json* ./
RUN npm ci

# Copy configuration, source code, and static content
COPY tsconfig.json next.config.ts .oxlintrc.json* ./
COPY public ./public
COPY src ./src
COPY data ./data

# Ensure data JSONs are mirrored into public API directory before building
RUN mkdir -p public/api && cp -r data/api/v1 public/api/

# Build static HTML/CSS/JS export
RUN npm run build

# ==========================================
# Stage 2: Serve static files with Nginx
# ==========================================
FROM nginx:alpine AS runner

# Remove default nginx static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy custom Nginx configuration optimized for Next.js SSG
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy static build output from builder stage
COPY --from=builder /app/out /usr/share/nginx/html

# Expose HTTP port
EXPOSE 80

# Healthcheck
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
