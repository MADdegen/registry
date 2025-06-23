const fs = require('fs');
const networksJson = JSON.parse(fs.readFileSync('./src/networks.json', 'utf8'));
const schemaContent = fs.readFileSync('./src/schemas.ts', 'utf8');

// Extract network IDs from schema
const schemaMatches = schemaContent.match(/literal\("([^"]+)"\)/g);
const schemaNetworks = schemaMatches ? schemaMatches.map(match => match.match(/literal\("([^"]+)"\)/)[1]) : [];

// Get networks from networks.json
const allNetworkIds = networksJson.networks.map(n => n.id);

console.log('Networks in networks.json but missing from schema:');
const missingFromSchema = allNetworkIds.filter(network => !schemaNetworks.includes(network));
missingFromSchema.forEach(network => console.log(`  "${network}",`));

console.log('\nTotal missing networks:', missingFromSchema.length); 