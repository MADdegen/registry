const { Registry } = require('./dist/index.js');
const fs = require('fs');

// Load the registry data
const networks = JSON.parse(fs.readFileSync('./src/networks.json', 'utf8')).networks;
const providers = [
  JSON.parse(fs.readFileSync('./src/providers/quicknode.json', 'utf8'))
];

const registry = new Registry({ networks, providers });

// Test 1: Regular network override
console.log('Test 1: Regular network override (avalanche-fuji)');
try {
  const config = {
    networkId: 'avalanche-fuji',
    providerId: 'quicknode',
    apiKey: 'test-api-key',
    endpoint: 'test-endpoint'
  };
  const endpoint = registry.buildEndpoint(config);
  console.log('Endpoint:', endpoint);
} catch (error) {
  console.error('Error:', error.message);
}

// Test 2: Endpoint override (avalanche-mainnet)
console.log('\nTest 2: Endpoint override (avalanche-mainnet)');
try {
  const config = {
    networkId: 'avalanche-mainnet',
    providerId: 'quicknode',
    apiKey: 'test-api-key',
    endpoint: 'test-endpoint'
  };
  const endpoint = registry.buildEndpoint(config);
  console.log('Endpoint:', endpoint);
} catch (error) {
  console.error('Error:', error.message);
}

// Test 3: No override
console.log('\nTest 3: No override (ethereum-mainnet)');
try {
  const config = {
    networkId: 'ethereum-mainnet',
    providerId: 'quicknode',
    apiKey: 'test-api-key',
    endpoint: 'test-endpoint'
  };
  const endpoint = registry.buildEndpoint(config);
  console.log('Endpoint:', endpoint);
} catch (error) {
  console.error('Error:', error.message);
} 