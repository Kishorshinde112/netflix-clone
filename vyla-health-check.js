// Simple Vyla health check script
const httpx = require('httpx');
const { execSync } = require('child_process');
const fs = require('fs');

console.log('=== Vyla Service Health Check ===');

// Check if Vyla service directory exists
try {
  const vylaDir = './services/vyla';
  if (fs.existsSync(vylaDir)) {
    console.log('✅ Vyla service directory exists');
  } else {
    console.log('❌ Vyla service directory does NOT exist');
  }
} catch (err) {
  console.log('Error checking Vyla directory:', err.message);
}

// Check environment variables
const requiredEnv = ['VYLA_BASE_URL', 'TMDB_API_KEY'];
console.log('\nEnvironment variables:');
requiredEnv.forEach(envVar => {
  const value = process.env[envVar];
  if (value) {
    console.log(`  ✅ ${envVar}: ${value}`);
  } else {
    console.log(`  ❌ ${envVar}: NOT SET`);
  }
});

// Test Vyla service connectivity
async function testVylaConnection() {
  const vylaBaseUrl = process.env.VYLA_BASE_URL;
  if (!vylaBaseUrl) {
    console.log('\n❌ VYLA_BASE_URL not set - cannot test connection');
    return;
  }

  console.log(`\nTesting Vyla service at: ${vylaBaseUrl}`);

  try {
    const response = await httpx.request(`${vylaBaseUrl}/health`, {
      method: 'GET',
      timeout: 10000
    });

    console.log(`✅ Vyla service responded with status: ${response.statusCode}`);

    if (response.statusCode === 200) {
      const body = await httpx.read(response, 'utf8');
      console.log('✅ Vyla service health check successful');
      console.log(`   Response: ${body.substring(0, 100)}...`);
    }
  } catch (error) {
    console.log(`❌ Vyla service connection failed: ${error.message}`);
    console.log('This could indicate the Vyla service is not running or not accessible');
  }
}

// Check if node modules are installed for Vyla
async function checkVylaDependencies() {
  try {
    const vylaNodeModules = './services/vyla/node_modules';
    if (fs.existsSync(vylaNodeModules)) {
      console.log('✅ Vyla service node_modules found');

      // Try to check if server.js exists
      const serverPath = './services/vyla/server.js';
      if (fs.existsSync(serverPath)) {
        console.log('✅ Vyla server.js found');
      } else {
        console.log('❌ Vyla server.js NOT found');
      }
    } else {
      console.log('❌ Vyla service node_modules NOT found');
    }
  } catch (err) {
    console.log('Error checking Vyla dependencies:', err.message);
  }
}

// Run checks
testVylaConnection().then(() => {
  checkVylaDependencies();
});

console.log('\n=== Health Check Complete ===');