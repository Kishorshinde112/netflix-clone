# Vyla Service Setup Guide

## Understanding the Vyla Configuration Issue

The error "Vyla setup incomplete. Configure VYLA_BASE_URL and TMDB_API_KEY on the server" occurs because:

1. **Vyla Service Not Running**: The Vyla service that handles streaming sources is not running
2. **URL Misconfiguration**: The `VYLA_BASE_URL` is pointing to `http://localhost:7860` but in Heroku's containerized environment, `localhost` doesn't work the same way

## Solution for Heroku Deployment

### 1. Verify Your Current Configuration

First, let's check what's in your Heroku config:

```bash
heroku config
```

Make sure you have these key variables:
```
MEDIA_PROVIDER=vyla
VYLA_BASE_URL=http://localhost:7860
TMDB_API_KEY=your_actual_tmdb_key_here
```

### 2. For Multi-Process Deployment (Recommended)

Since you've already added the Procfile and multi-process startup script, ensure you're properly running both services.

**For local testing** (when developing locally):
```bash
# Terminal 1: Start Vyla service
cd services/vyla
node server.js

# Terminal 2: Start main app
cd /path/to/netflix-clone
npm run build
npm start
```

**For Heroku deployment**:
1. Make sure your `Procfile` exists:
```
web: node scripts/heroku-start.js
vyla: cd services/vyla && node server.js
```

2. The Heroku deployment should automatically start both processes.

### 3. Alternative: Single Service Configuration

If you're having issues with the multi-process setup, you can configure the app to work with a single service approach by:

1. **Using Docker Compose locally**:
   Create a `docker-compose.yml`:
   ```yaml
   version: '3.8'
   services:
     web:
       build: .
       ports:
         - "8000:8000"
       environment:
         - VYLA_BASE_URL=http://vyla:7860
         - MEDIA_PROVIDER=vyla
       depends_on:
         - vyla
     vyla:
       build: ./services/vyla
       ports:
         - "7860:7860"
       environment:
         - PORT=7860
   ```

### 4. Troubleshooting Steps

1. **Check if Vyla service is running**:
   ```bash
   # In your Heroku app logs
   heroku logs --tail
   ```

2. **Verify service connectivity**:
   ```bash
   # Test if Vyla service can be reached
   curl -v http://localhost:7860/health
   ```

3. **Check your Vyla service logs**:
   ```bash
   # In your Heroku app logs
   heroku logs -n 1000
   ```

### 5. If You Need to Restart Services

**For Heroku**:
```bash
# Restart both processes
heroku ps:restart web
heroku ps:restart vyla

# Or restart all dynos
heroku ps:restart
```

## Testing the Enhanced Player

Once your Vyla service is properly running:

1. **Log in** to your application using:
   - Username: `kishor`
   - Password: `tGEB-nZiMRmQBMx3BfvR`
   - OR Username: `friend`
   - Password: `MSrj6ENhn4S3U0MulYs8`

2. **Navigate to a title** that has multiple sources

3. **When playing**, you should now see the enhanced player with:
   - Detailed source information (quality, format, codec, size)
   - Ability to choose between different sources
   - Better error handling and fallbacks

## Key Points

- The enhanced cinematic player features are already implemented and ready
- The issue was with the Vyla service not being accessible
- Once both services are running properly, users will see the improved source selection experience
- The multi-process setup in your Procfile should handle this automatically

## Quick Fix for Immediate Testing

If you want to test the enhanced player features immediately:

1. **Update the VYLA_BASE_URL in your Heroku config**:
   ```
   VYLA_BASE_URL=http://127.0.0.1:7860
   ```

2. **Restart your Heroku application**:
   ```bash
   heroku restart
   ```

3. **Check your logs for Vyla service status**:
   ```bash
   heroku logs --tail
   ```