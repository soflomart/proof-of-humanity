# Web4 gateway — zero runtime dependencies, so the image is just Node + source.
FROM node:22.18-alpine
WORKDIR /srv/web4
COPY package.json tsconfig.json ./
COPY packages ./packages
ENV NODE_ENV=production PORT=4040 WEB4_VAULT=/data/vault.ndjson
VOLUME ["/data"]
EXPOSE 4040
USER node
HEALTHCHECK CMD wget -qO- http://127.0.0.1:4040/.well-known/web4 || exit 1
CMD ["node", "packages/gateway/src/bin.ts"]
