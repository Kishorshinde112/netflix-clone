#!/bin/bash
# Heroku-specific Vyla service startup script
# This addresses Heroku container execution issues

echo "Starting Vyla service for Heroku..."

# Ensure we're in the right location
cd /app || exit 1

# Check if Vyla service directory exists
if [ ! -d "services/vyla" ]; then
    echo "ERROR: Vyla service directory not found"
    exit 1
fi

# Change to Vyla directory and start service
cd services/vyla || exit 1

echo "Starting Vyla service with PORT=7860"
PORT=7860 node server.js

echo "Vyla service exited with code $?"