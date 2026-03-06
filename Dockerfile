# Stage 1: Build
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Production
FROM node:18-alpine
WORKDIR /app

# Set Node environment to production
ENV NODE_ENV=production

# Copy only the compiled code and the package files
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./

# Install ONLY production dependencies to keep the image tiny and stable
RUN npm install --only=production

# 🚨 MATCH YOUR PORT: Changed from 3000 to 3001
EXPOSE 3001

# Command to run the NestJS app
CMD ["node", "dist/main.js"]