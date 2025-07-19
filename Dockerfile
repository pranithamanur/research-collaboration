# Use official Node image
FROM node:18

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy rest of the application
COPY . .

# Expose backend port
EXPOSE 5000

# Start the server
CMD ["node", "server/server.js"]
