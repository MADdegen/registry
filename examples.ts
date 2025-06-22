import {
  Registry,
  registry,
  type Network,
  type Provider,
  type EndpointConfig,
  type ProviderNetwork,
  type NetworkId,
  type ProviderId,
} from "./src/index";

console.log("🚀 @bastiencodes/registry TypeScript Example\n");

// 1. Get all available networks
console.log("1. All Available Networks:");
const allNetworks: Network[] = registry.getNetworks();
console.log(`Total networks: ${allNetworks.length}`);
console.log(
  "First 5 networks:",
  allNetworks.slice(0, 5).map((n) => n.name)
);
console.log();

// 2. Get a specific network by ID (with TypeScript suggestions!)
console.log("2. Get Specific Network:");
// Try typing: registry.getNetworkById('ethereum-') - you'll get suggestions!
const ethereumNetwork = registry.getNetworkById("ethereum-mainnet");
if (ethereumNetwork) {
  console.log("Ethereum Mainnet:", {
    id: ethereumNetwork.id,
    name: ethereumNetwork.name,
    chainId: ethereumNetwork.chainId,
    isTestnet: ethereumNetwork.isTestnet,
  });
}
console.log();

// 3. Get all available providers
console.log("3. All Available Providers:");
const allProviders: Provider[] = registry.getProviders();
console.log(`Total providers: ${allProviders.length}`);
console.log(
  "Providers:",
  allProviders.map((p) => p.name)
);
console.log();

// 4. Get a specific provider by ID (with TypeScript suggestions!)
console.log("4. Get Specific Provider:");
// Try typing: registry.getProviderById('alc') - you'll get suggestions!
const alchemyProvider = registry.getProviderById("alchemy");
if (alchemyProvider) {
  console.log("Alchemy Provider:", {
    id: alchemyProvider.id,
    name: alchemyProvider.name,
    website: alchemyProvider.website,
    supportedNetworks: alchemyProvider.networks.length,
  });
}
console.log();

// 5. Find providers that support a specific network (with TypeScript suggestions!)
console.log("5. Providers for Ethereum Mainnet:");
// Try typing: registry.getProvidersForNetwork('ethereum-') - you'll get suggestions!
const ethereumProviders: Provider[] =
  registry.getProvidersForNetwork("ethereum-mainnet");
console.log(
  `Providers supporting Ethereum Mainnet: ${ethereumProviders.length}`
);
ethereumProviders.forEach((provider) => {
  console.log(`  - ${provider.name} (${provider.id})`);
});
console.log();

// 6. Build endpoint URLs with typed configs (with TypeScript suggestions!)
console.log("6. Building Endpoint URLs:");
const apiKey = "your-api-key-here";

// Ethereum + Alchemy (typed config)
const ethereumAlchemyConfig: EndpointConfig = {
  networkId: "ethereum-mainnet", // Try typing 'ethereum-' for suggestions!
  providerId: "alchemy", // Try typing 'alc' for suggestions!
  apiKey: apiKey,
};
const ethereumAlchemyEndpoint = registry.buildEndpoint(ethereumAlchemyConfig);
console.log("Ethereum + Alchemy:", ethereumAlchemyEndpoint);

// Polygon + Infura (typed config)
const polygonInfuraConfig: EndpointConfig = {
  networkId: "polygon-mainnet", // Try typing 'polygon-' for suggestions!
  providerId: "infura", // Try typing 'inf' for suggestions!
  apiKey: apiKey,
};
const polygonInfuraEndpoint = registry.buildEndpoint(polygonInfuraConfig);
console.log("Polygon + Infura:", polygonInfuraEndpoint);

// Bitcoin + QuickNode (typed config)
const bitcoinQuickNodeConfig: EndpointConfig = {
  networkId: "bitcoin-mainnet", // Try typing 'bitcoin-' for suggestions!
  providerId: "quicknode", // Try typing 'quick' for suggestions!
  endpoint: "your-quicknode-endpoint-slug", // Required for QuickNode
  apiKey: apiKey,
};
const bitcoinQuickNodeEndpoint = registry.buildEndpoint(bitcoinQuickNodeConfig);
console.log("Bitcoin + QuickNode:", bitcoinQuickNodeEndpoint);

// Solana + Alchemy (typed config)
const solanaAlchemyConfig: EndpointConfig = {
  networkId: "solana-mainnet", // Try typing 'solana-' for suggestions!
  providerId: "alchemy", // Try typing 'alc' for suggestions!
  apiKey: apiKey,
};
const solanaAlchemyEndpoint = registry.buildEndpoint(solanaAlchemyConfig);
console.log("Solana + Alchemy:", solanaAlchemyEndpoint);
console.log();

// 7. Get complete provider-network configuration (with TypeScript suggestions!)
console.log("7. Complete Provider-Network Configuration:");
const config: ProviderNetwork = registry.getProviderNetwork({
  networkId: "arbitrum-mainnet", // Try typing 'arbitrum-' for suggestions!
  providerId: "alchemy", // Try typing 'alc' for suggestions!
  apiKey: apiKey,
});
console.log("Arbitrum + Alchemy Config:", {
  provider: config.provider.name,
  network: config.network.name,
  endpoint: config.endpoint,
  chainId: config.network.chainId,
});
console.log();

// 8. Check network support across providers (with TypeScript suggestions!)
console.log("8. Network Support Analysis:");
const popularNetworks: NetworkId[] = [
  "ethereum-mainnet",
  "polygon-mainnet",
  "arbitrum-mainnet",
  "bitcoin-mainnet",
  "solana-mainnet",
];
popularNetworks.forEach((networkId) => {
  const providers = registry.getProvidersForNetwork(networkId);
  const network = registry.getNetworkById(networkId);
  if (network) {
    console.log(`${network.name}: ${providers.length} providers`);
    providers.forEach((provider) => {
      console.log(`  - ${provider.name}`);
    });
  }
});
console.log();

// 9. Find networks without chain IDs (like Bitcoin/Solana)
console.log("9. Networks without Chain IDs:");
const networksWithoutChainId: Network[] = allNetworks.filter(
  (network) => network.chainId === undefined
);
console.log(`Networks without chain IDs: ${networksWithoutChainId.length}`);
networksWithoutChainId.forEach((network) => {
  console.log(`  - ${network.name} (${network.id})`);
});
console.log();

// 10. Provider overrides example
console.log("10. Provider Overrides Example:");
const providersWithOverrides: Provider[] = allProviders.filter(
  (provider) => provider.overrides && Object.keys(provider.overrides).length > 0
);
console.log(`Providers with overrides: ${providersWithOverrides.length}`);
providersWithOverrides.forEach((provider) => {
  console.log(`${provider.name} overrides:`, provider.overrides);
});
console.log();

// 11. Type-safe network filtering
console.log("11. Type-Safe Network Filtering:");
const testnets: Network[] = allNetworks.filter((network) => network.isTestnet);
const mainnets: Network[] = allNetworks.filter((network) => !network.isTestnet);
console.log(`Testnets: ${testnets.length}, Mainnets: ${mainnets.length}`);

// 12. Provider endpoint template analysis
console.log("12. Provider Endpoint Templates:");
allProviders.forEach((provider) => {
  console.log(`${provider.name}: ${provider.endpoint}`);
});
console.log();

// 13. Network logo URLs
console.log("13. Network Logo URLs:");
const sampleNetworks = allNetworks.slice(0, 3);
sampleNetworks.forEach((network) => {
  console.log(`${network.name}: ${network.logo}`);
});
console.log();

// 14. Error handling example
console.log("14. Error Handling Example:");
// Note: These will now cause TypeScript errors since we're using literal types
// This demonstrates the type safety benefits
console.log(
  "TypeScript will prevent invalid network/provider IDs at compile time!"
);
console.log();

// 15. Advanced usage: Building multiple endpoints with typed configs
console.log("15. Building Multiple Endpoints:");
const endpointConfigs: EndpointConfig[] = [
  {
    networkId: "ethereum-mainnet",
    providerId: "alchemy",
    apiKey: "alchemy-key",
  },
  { networkId: "polygon-mainnet", providerId: "infura", apiKey: "infura-key" },
  {
    networkId: "arbitrum-mainnet",
    providerId: "quicknode",
    endpoint: "your-quicknode-endpoint-slug", // Required for QuickNode
    apiKey: "quicknode-key",
  },
  {
    networkId: "bitcoin-mainnet",
    providerId: "quicknode",
    endpoint: "your-quicknode-endpoint-slug", // Required for QuickNode
    apiKey: "quicknode-key",
  },
  { networkId: "solana-mainnet", providerId: "alchemy", apiKey: "alchemy-key" },
];

endpointConfigs.forEach((config) => {
  try {
    const endpoint = registry.buildEndpoint(config);
    console.log(`${config.networkId} + ${config.providerId}: ${endpoint}`);
  } catch (error) {
    console.log(
      `Error building endpoint for ${config.networkId} + ${config.providerId}:`,
      error
    );
  }
});
console.log();

// 16. Demonstrate TypeScript suggestions in action
console.log("16. TypeScript Suggestions Demo:");
console.log("Try these in your IDE:");
console.log(
  '- registry.getNetworkById("ethereum-") - you\'ll see all Ethereum networks'
);
console.log('- registry.getProviderById("alc") - you\'ll see Alchemy');
console.log(
  '- registry.getProvidersForNetwork("polygon-") - you\'ll see all Polygon networks'
);
console.log(
  '- const config: EndpointConfig = { networkId: "bitcoin-", providerId: "quick" }'
);
console.log();

// 17. Custom Registry instance example
console.log("17. Custom Registry Instance:");
const customNetworks: Network[] = [
  {
    id: "ethereum-mainnet",
    name: "Ethereum",
    logo: "https://example.com/eth.png",
    chainId: 1,
    isTestnet: false,
  },
];
const customProviders: Provider[] = [
  {
    id: "alchemy",
    name: "Alchemy",
    website: "https://alchemy.com",
    endpoint: "https://{network}.g.alchemy.com/v2/{apiKey}",
    networks: ["ethereum-mainnet"],
  },
];
const customRegistry = new Registry({
  networks: customNetworks,
  providers: customProviders,
});
console.log("Custom registry networks:", customRegistry.getNetworks().length);
console.log("Custom registry providers:", customRegistry.getProviders().length);
console.log();

console.log("✅ TypeScript Example completed!");
console.log(
  "💡 Tip: Open this file in your IDE and try typing the registry method calls to see suggestions!"
);

console.log("🔗 Blockchain Provider Registry Examples\n");

// Example 1: Basic usage with Infura
console.log("1️⃣ Infura Example:");
const infuraEndpoint = registry.buildEndpoint({
  networkId: "ethereum-mainnet",
  providerId: "infura",
  apiKey: "your-infura-api-key",
});
console.log(`   Endpoint: ${infuraEndpoint}\n`);

// Example 2: QuickNode with endpoint slug
console.log("2️⃣ QuickNode Example:");
const quicknodeEndpoint = registry.buildEndpoint({
  networkId: "abstract-mainnet",
  providerId: "quicknode",
  endpoint: "alien-silent-log", // Your QuickNode endpoint slug
  apiKey: "48b897200dff3533de4e454bbeed46a3e74bb84e", // Your QuickNode secret/token
});
console.log(`   Endpoint: ${quicknodeEndpoint}\n`);

// Example 3: Alchemy with API key
console.log("3️⃣ Alchemy Example:");
const alchemyEndpoint = registry.buildEndpoint({
  networkId: "polygon-mainnet",
  providerId: "alchemy",
  apiKey: "your-alchemy-api-key",
});
console.log(`   Endpoint: ${alchemyEndpoint}\n`);

// Example 4: Get provider-network compatibility
console.log("4️⃣ Provider-Network Compatibility:");
const ethereumMainnetProviders =
  registry.getProvidersForNetwork("ethereum-mainnet");
console.log(
  `   Ethereum Mainnet providers: ${ethereumMainnetProviders
    .map((p) => p.name)
    .join(", ")}`
);

const quicknodeNetworks = registry.getNetworksForProvider("quicknode");
console.log(
  `   QuickNode supported networks: ${quicknodeNetworks.length} networks\n`
);

// Example 5: Error handling for missing QuickNode config
console.log("5️⃣ Error Handling Example:");
try {
  registry.buildEndpoint({
    networkId: "ethereum-mainnet",
    providerId: "quicknode",
    // Missing endpoint and apiKey - should throw error
  });
} catch (error) {
  console.log(
    `   Error: ${error instanceof Error ? error.message : String(error)}`
  );
}
