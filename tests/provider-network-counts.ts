import { registry } from "../src/index";

console.log("\nProvider Network Counts:");
console.log("=======================");

const providers = registry.getProviders();

providers.forEach((provider) => {
  console.log(`${provider.name}: ${provider.networks.length} networks`);
});

const totalNetworks = providers.reduce(
  (sum, provider) => sum + provider.networks.length,
  0
);
console.log(`\nTotal: ${totalNetworks} network-provider combinations`);
