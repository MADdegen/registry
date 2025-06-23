const fs = require('fs');
const path = require('path');

// Read networks.json
const networksJson = JSON.parse(fs.readFileSync('./src/networks.json', 'utf8'));
const allNetworkIds = networksJson.networks.map(n => n.id);

// Read schema
const schemaContent = fs.readFileSync('./src/schemas.ts', 'utf8');
const schemaMatches = schemaContent.match(/literal\("([^"]+)"\)/g);
const schemaNetworks = schemaMatches ? schemaMatches.map(match => match.match(/literal\("([^"]+)"\)/)[1]) : [];

// Read all provider configs
const providersDir = './src/providers';
const providerFiles = fs.readdirSync(providersDir).filter(file => file.endsWith('.json'));

let allProviderNetworks = new Set();

providerFiles.forEach(file => {
  const providerConfig = JSON.parse(fs.readFileSync(path.join(providersDir, file), 'utf8'));
  providerConfig.networks.forEach(network => allProviderNetworks.add(network));
});

allProviderNetworks = Array.from(allProviderNetworks);

console.log('Networks in provider configs but missing from networks.json:');
const missingFromNetworksJson = allProviderNetworks.filter(network => !allNetworkIds.includes(network));
missingFromNetworksJson.forEach(network => console.log(`  "${network}",`));

console.log('\nNetworks in provider configs but missing from schema:');
const missingFromSchema = allProviderNetworks.filter(network => !schemaNetworks.includes(network));
missingFromSchema.forEach(network => console.log(`  "${network}",`));

console.log('\nSummary:');
console.log('- Total networks in providers:', allProviderNetworks.length);
console.log('- Total networks in networks.json:', allNetworkIds.length);
console.log('- Total networks in schema:', schemaNetworks.length);
console.log('- Missing from networks.json:', missingFromNetworksJson.length);
console.log('- Missing from schema:', missingFromSchema.length); 