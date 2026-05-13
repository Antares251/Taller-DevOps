FROM node:18-alpine AS deps
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev

FROM node:18-alpine
WORKDIR /app

LABEL maintainer="Tec Laguna DevOps"
LABEL version="1.0.0"

COPY --from=deps /app/node_modules ./node_modules

COPY src/ ./src/
COPY package.json ./

EXPOSE 3000

USER node

CMD [ "node", "src/index.js" ]