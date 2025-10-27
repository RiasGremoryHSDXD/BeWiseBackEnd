# Use lightweight Node.js runtime
FROM node:22-alpine

# Set working directory inside the container
WORKDIR /usr/src/app

# Copy dependency files first (for layer caching)
COPY package*.json ./

# Install dependencies (production only)
RUN npm install --production

# Copy all project files (including src folder)
COPY . .

# Expose the port your app listens on
EXPOSE 3000

# Start the app — note the new path to index.mjs
CMD ["node", "src/index.mjs"]
