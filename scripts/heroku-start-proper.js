import { spawn } from 'child_process';
import { execSync } from 'child_process';

console.log('Starting multi-process application with proper Vyla service handling...');

// First check if Vyla service directory exists
try {
  const vylaPath = './services/vyla';
  const fs = await import('fs');
  if (fs.existsSync(vylaPath)) {
    console.log('Vyla service directory found');
  } else {
    console.log('Vyla service directory NOT found');
  }
} catch (err) {
  console.log('Error checking Vyla service directory:', err.message);
}

// Start Vyla service first
const vyla = spawn('sh', ['-c', 'cd /app/services/vyla && PORT=7860 node server.js'], {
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
  const app = spawn('sh', ['-c', 'cd /app/backend && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt && .venv/bin/python3 personal_server.py'], {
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
}, 5000);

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