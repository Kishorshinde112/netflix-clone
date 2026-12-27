# Complete Vyla Debugging Guide

## Problem Summary
You're still experiencing "Vyla playback timed out or could not connect" errors even after all fixes. This indicates a deeper issue with Vyla service integration.

## Root Cause Analysis

Based on logs and investigation, the problem is likely in one of these areas:

1. **Vyla service not starting properly in Heroku**
2. **Vyla service not accessible at configured URL**
3. **Backend Vyla service connection failures**
4. **Missing environment configuration**

## Immediate Debugging Steps

### Step 1: Check Process Status
```bash
heroku ps --app kishor-cinema-261031-k112
```
Look for `vyla` process in the output.

### Step 2: Check Vyla Service Logs
```bash
heroku logs --app kishor-cinema-261031-k112 -n 100 | grep -i vyla
```

### Step 3: Verify Configuration
```bash
heroku config --app kishor-cinema-261031-k112
```
Verify `VYLA_BASE_URL` is set correctly.

### Step 4: Manual Vyla Service Test
```bash
heroku run bash --app kishor-cinema-261031-k112
# Then inside Heroku shell:
cd /app/services/vyla
node server.js &
```

## Critical Fixes Implemented

### 1. Backend Fallback Handling
Improved `/api/sources` endpoint to handle Vyla service failures gracefully

### 2. Procfile Optimization
Fixed working directory in Procfile for reliable Vyla service startup

### 3. Comprehensive Error Diagnostics
Added better error reporting to identify Vyla service connectivity issues

## What to Check Now

### If Vyla Process Not Running:
```bash
heroku ps:scale vyla=1 --app kishor-cinema-261031-k112
```

### If Vyla Service Fails to Start:
1. Check if `node_modules` exist in `services/vyla` directory
2. Verify `PORT=7860` environment variable is properly set
3. Confirm `server.js` file exists and is executable

### Test Vyla Service Directly:
```bash
curl -v $(heroku config:get VYLA_BASE_URL --app kishor-cinema-261031-k112)/health
```

## Expected Behavior After Fix

1. Vyla service should start correctly in Heroku
2. Backend should gracefully handle Vyla service unavailability
3. Users should be able to play content even when Vyla service is temporarily down
4. Error messages should be more informative about what went wrong

## Quick Fix Command
```bash
heroku restart --app kishor-cinema-261031-k112
heroku ps:scale vyla=1 --app kishor-cinema-261031-k112
```

## Next Steps

1. Run the restart commands above
2. Monitor logs for Vyla service startup messages
3. Test Vyla playback after restart
4. If issues persist, check if Vyla service dependencies are installed properly