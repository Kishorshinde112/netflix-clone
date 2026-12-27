# Heroku Multi-Process Deployment Setup

## The Problem

The "Vyla playback timed out or could not connect" error occurs because:

1. The Vyla service is starting correctly but may be timing out due to container network configuration
2. The main application may not be starting the backend properly for Heroku
3. There may be connection timeouts between the services

## Solution: Improved Multi-Process Setup

### 1. Updated Procfile for Better Heroku Compatibility

Replace your `Procfile` with this version:

```
web: node scripts/heroku-start.js
vyla: cd services/vyla && node server.js
```

### 2. Updated heroku-start.js for Better Container Handling

Here's an improved version that handles container networking better:

```javascript
import { spawn } from 'child_process';

console.log('Starting multi-process application...');

// Start Vyla service first
const vyla = spawn('node', ['services/vyla/server.js'], {
  cwd: '.',
  stdio: 'inherit'
});

vyla.on('error', (error) => {
  console.error('Failed to start Vyla service:', error);
  process.exit(1);
});

vyla.on('close', (code) => {
  console.log(`Vyla service exited with code ${code}`);
});

// Give Vyla some time to start and stabilize
setTimeout(() => {
  console.log('Vyla service started, now starting main app...');
  
  // Start main application using the proper backend
  const app = spawn('sh', ['-c', 'cd backend && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt && .venv/bin/python3 personal_server.py'], {
    cwd: '.',
    stdio: 'inherit'
  });

  app.on('error', (error) => {
    console.error('Failed to start main app:', error);
    process.exit(1);
  });

  app.on('close', (code) => {
    console.log(`Main app exited with code ${code}`);
    process.exit(code);
  });
}, 5000);

// Handle shutdown gracefully
process.on('SIGTERM', () => {
  console.log('Shutting down...');
  vyla.kill('SIGTERM');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('Shutting down...');
  vyla.kill('SIGINT');
  process.exit(0);
});
```

### 3. Alternative Simpler Approach

For immediate testing, let's use a much simpler approach:

1. **Set your Procfile to:**
```
web: cd backend && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt && .venv/bin/python3 personal_server.py
vyla: cd services/vyla && node server.js
```

2. **Use this simpler heroku-start.js:**
```javascript
import { spawn } from 'child_process';

console.log('Starting multi-process application...');

// Start Vyla service first
const vyla = spawn('node', ['services/vyla/server.js'], {
  cwd: '.',
  stdio: 'inherit'
});

vyla.on('error', (error) => {
  console.error('Failed to start Vyla service:', error);
});

vyla.on('close', (code) => {
  console.log(`Vyla service exited with code ${code}`);
});

// Give Vyla some time to start
setTimeout(() => {
  console.log('Vyla service started, now starting main app...');
  
  // Start main application
  const app = spawn('sh', ['-c', 'cd backend && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt && .venv/bin/python3 personal_server.py'], {
    cwd: '.',
    stdio: 'inherit'
  });

  app.on('error', (error) => {
    console.error('Failed to start main app:', error);
  });

  app.on('close', (code) => {
    console.log(`Main app exited with code ${code}`);
    process.exit(code);
  });
}, 3000);

// Handle shutdown
process.on('SIGTERM', () => {
  console.log('Shutting down...');
  vyla.kill('SIGTERM');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('Shutting down...');
  vyla.kill('SIGINT');
  process.exit(0);
});
```

### 4. Final Recommendation

For immediate resolution, try this simple approach:

1. **Update your Procfile:**
```
web: cd backend && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt && .venv/bin/python3 personal_server.py
vyla: cd services/vyla && node server.js
```

2. **Restart your Heroku app:**
```bash
heroku restart
```

3. **Add this environment variable for better timeouts:**
   ```
   VYLA_TIMEOUT=60000
   ```

### 5. Testing Your Setup

After making these changes:
1. **Check that both services start properly:**
   ```bash
   heroku logs --tail
   ```

2. **Verify Vyla service health:**
   ```bash
   curl -v https://your-app-name.herokuapp.com/health
   ```

3. **Test your enhanced player features**

The key insight is that in a containerized environment, you need to:
- Properly install Python dependencies for the backend
- Make sure both processes can communicate properly
- Set appropriate timeouts for Vyla connections

## Quick Fix for Immediate Testing

If you want to test immediately without redeploying:

1. **Add this to your Heroku config vars:**
   ```
   VYLA_TIMEOUT=60000
   ```

2. **Restart your app:**
   ```bash
   heroku restart
   ```

3. **Wait a few minutes for services to fully start**

The enhanced cinematic player features (source selection, detailed info, etc.) should work as soon as the Vyla service is properly communicating with the main app.