FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
COPY packages/database/package*.json ./packages/database/
COPY apps/api/package*.json ./apps/api/
RUN npm ci --workspace=packages/database --workspace=apps/api
COPY . .
RUN npm run build --workspace=apps/api
EXPOSE 3001
CMD ["npm", "run", "start", "--workspace=apps/api"]
