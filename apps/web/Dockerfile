FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
COPY apps/web/package*.json ./apps/web/
RUN npm ci --workspace=apps/web
COPY . .
RUN npm run build --workspace=apps/web
EXPOSE 3000
CMD ["npm", "start", "--workspace=apps/web"]
