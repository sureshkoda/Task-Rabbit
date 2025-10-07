# Build frontend
FROM node:18-alpine as frontend-build
WORKDIR /app/frontend
COPY ../frontend/package*.json ./
RUN npm ci
COPY ../frontend ./
RUN npm run build

# Backend image
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
# copy built frontend into backend's frontend/dist
COPY --from=frontend-build /app/frontend/dist ./frontend/dist
EXPOSE 5000
CMD ["node", "src/server.js"]
