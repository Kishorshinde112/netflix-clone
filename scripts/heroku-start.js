import { spawn } from 'child_process';
import { execSync } from 'child_process';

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
  const app = spawn('node', ['scripts/dev.mjs', '8000'], {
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