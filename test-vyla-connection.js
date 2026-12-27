// Simple test to verify Vyla connection
const http = require('http');
const { exec } = require('child_process');

// Test if Vyla service is accessible
function testVylaConnection() {
  console.log('Testing Vyla service connection...');

  const options = {
    hostname: 'localhost',
    port: 7860,
    path: '/health',
    method: 'GET',
    timeout: 5000
  };

  const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    console.log(`HEADERS: ${JSON.stringify(res.headers)}`);
    res.setEncoding('utf8');
    res.on('data', (chunk) => {
      console.log(`BODY: ${chunk}`);
    });
    res.on('end', () => {
      console.log('Vyla service connection test completed');
    });
  });

  req.on('error', (e) => {
    console.error('Problem with Vyla test:', e.message);
  });

  req.on('timeout', () => {
    console.error('Vyla service timeout');
    req.destroy();
  });

  req.setTimeout(5000);
  req.end();
}

// Test the full startup process
function testStartup() {
  console.log('Testing full startup process...');

  // This would be run in the Heroku environment
  const startupCmd = 'cd backend && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt && .venv/bin/python3 personal_server.py';

  console.log('Startup command would be:', startupCmd);
  console.log('This should start the main backend server');

  // Test Vyla startup separately
  const vylaCmd = 'cd services/vyla && node server.js';
  console.log('Vyla command would be:', vylaCmd);
  console.log('This should start the Vyla service on port 7860');
}

// Run tests
testVylaConnection();
testStartup();

console.log('Vyla connection testing complete');