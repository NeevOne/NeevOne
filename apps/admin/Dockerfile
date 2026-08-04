FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
COPY apps/admin/package*.json ./apps/admin/
RUN npm ci --workspace=apps/admin
COPY . .
RUN npm run build --workspace=apps/admin
EXPOSE 3000
CMD ["npm", "start", "--workspace=apps/admin"]
