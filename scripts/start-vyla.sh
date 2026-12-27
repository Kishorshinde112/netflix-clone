#!/bin/bash
# Startup script for Vyla service to ensure it starts properly in Heroku

# Ensure we're in the right directory
cd /app/services/vyla

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "Installing Vyla service dependencies..."
    npm ci --only=production
fi

# Start the Vyla service
echo "Starting Vyla service on port 7860..."
exec node server.js