# Copia o Bootstrap e a fonte com o Node.js e serve o site com o nginx, na porta 8080.
FROM node:26-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY scripts ./scripts
RUN npm run prepare-assets

FROM nginxinc/nginx-unprivileged:1.29-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
WORKDIR /usr/share/nginx/html
COPY index.html ./
COPY css ./css
COPY js ./js
COPY --from=build /app/src ./src
EXPOSE 8080
