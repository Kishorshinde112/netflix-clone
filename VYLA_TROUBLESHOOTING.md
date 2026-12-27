# Vyla Playback Troubleshooting

The 502 Bad Gateway errors from `/api/sources/vyla:movie:1003596?season=1&episode=1` suggest that the Vyla service isn't properly connecting or the Vyla API is unreachable.

## Root Cause Analysis

Based on the Heroku logs and configuration:
1. The Vyla service process is defined in Procfile but appears not to be running
2. The main application starts successfully but can't reach the Vyla service for Vyla sources
3. The Vyla service may be failing to start or not accessible at the configured URL

## Immediate Actions Required

1. **Check Vyla service availability**: Ensure Vyla service is running and reachable
2. **Verify environment variables**: Make sure all required variables are set for Vyla
3. **Test direct Vyla connectivity**: Verify the Vyla service URL is accessible

## Recommended Fix

Add explicit error handling for Vyla service connectivity in the backend to provide better diagnostics: