#!/bin/bash

# Comprehensive Vyla service diagnostic script
# This script will help us verify Vyla service is working properly

echo "=== Vyla Service Diagnostic ==="

# Check if we can access the Vyla service directly
echo ""
echo "1. Checking Vyla service configuration..."
if [ -n "$VYLA_BASE_URL" ]; then
    echo "VYLA_BASE_URL: $VYLA_BASE_URL"
else
    echo "VYLA_BASE_URL not set in environment"
    # Try to get it from Heroku config
    echo "Getting from Heroku config..."
    VYLA_BASE_URL=$(heroku config:get VYLA_BASE_URL --app kishor-cinema-261031-k112 2>/dev/null)
    if [ -n "$VYLA_BASE_URL" ]; then
        echo "VYLA_BASE_URL from Heroku: $VYLA_BASE_URL"
    else
        echo "VYLA_BASE_URL still not found"
    fi
fi

echo ""
echo "2. Checking Vyla service directory..."
if [ -d "/app/services/vyla" ]; then
    echo "✓ Vyla service directory exists"
    ls -la /app/services/vyla
    if [ -f "/app/services/vyla/package.json" ]; then
        echo "✓ package.json found"
    else
        echo "✗ package.json not found"
    fi
    if [ -f "/app/services/vyla/server.js" ]; then
        echo "✓ server.js found"
    else
        echo "✗ server.js not found"
    fi
else
    echo "✗ Vyla service directory does not exist"
fi

echo ""
echo "3. Testing Vyla service startup manually..."
cd /app/services/vyla || exit 1
echo "Current directory: $(pwd)"
echo "Environment: PORT=$PORT"

# Test if node is available
if command -v node &> /dev/null; then
    echo "✓ Node.js available"
    node --version
else
    echo "✗ Node.js not available"
fi

# Test if we can start the Vyla service
echo "Starting Vyla service..."
PORT=7860 node server.js &
VYLA_PID=$!
echo "Vyla service started with PID: $VYLA_PID"

# Give it a moment to start
sleep 2

# Check if it's running
if ps -p $VYLA_PID > /dev/null; then
    echo "✓ Vyla service running with PID: $VYLA_PID"
else
    echo "✗ Vyla service not running"
fi

# Kill the test process
kill $VYLA_PID 2>/dev/null || true

echo ""
echo "4. Testing API endpoint access..."
cd /app/backend
curl -s -o /dev/null -w "HTTP Status: %{http_code}\n" "http://localhost:8000/api/sources/vyla%3Amovie%3A1003596?season=1&episode=1" || echo "Failed to test API"

echo ""
echo "=== Diagnostic Complete ==="