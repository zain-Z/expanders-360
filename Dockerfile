# Stage 1: Builder
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Runtime
FROM node:20-bullseye

WORKDIR /usr/src/app

RUN apt-get update && \
    apt-get install -y netcat mysql-client && \
    rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm ci --omit=dev

COPY --from=builder /usr/src/app/dist ./dist
COPY wait-for-dbs.sh ./
RUN chmod +x wait-for-dbs.sh

EXPOSE 3000
CMD ["sh", "-c", "./wait-for-dbs.sh && node dist/main.js"]
