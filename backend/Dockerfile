FROM node:18-alpine AS builder

RUN apk add --no-cache python3 make g++ git

WORKDIR /app

# Install deps (including devDeps for build & prisma)
COPY package.json package-lock.json* ./
RUN npm ci

# copy source
COPY prisma ./prisma
COPY tsconfig.json ./tsconfig.json
COPY . .

# Generate prisma client and build
RUN npm run prisma:generate
RUN npm run build

FROM node:18-alpine
RUN apk add --no-cache bash
WORKDIR /app

# copy runtime files
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

ENV NODE_ENV=production
EXPOSE 4000

ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["node", "dist/main.js"]
