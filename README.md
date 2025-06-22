# @bastiencodes/registry

A comprehensive registry of blockchain providers and networks with programmatic access to check provider-chain compatibility and endpoint construction.

## Features

- **100+ Networks**: Support for Ethereum, Polygon, Arbitrum, Bitcoin, Solana, and many more
- **7 Providers**: Alchemy, Infura, QuickNode, ThirdWeb, Blast, dRPC, Tenderly
- **Type Safety**: Full TypeScript support with literal types for network and provider IDs
- **Runtime Validation**: Valibot schemas for data validation
- **Endpoint Building**: Automatic endpoint URL construction with API key substitution
- **Provider Compatibility**: Check which providers support specific networks
- **Network Metadata**: Access to chain IDs, logos, and testnet flags

## Installation

```bash
npm install @bastiencodes/registry
# or
yarn add @bastiencodes/registry
# or
bun add @bastiencodes/registry
```

## Quick Start

```typescript
import { registry } from "@bastiencodes/registry";

// Get all available networks
const networks = registry.getNetworks();
console.log(`Total networks: ${networks.length}`);

// Get a specific network
const ethereum = registry.getNetworkById("ethereum-mainnet");
console.log(ethereum?.name); // "Ethereum"

// Get all providers for a network
const providers = registry.getProvidersForNetwork("polygon-mainnet");
console.log(providers.map((p) => p.name)); // ["Alchemy", "Infura", "QuickNode", ...]

// Build an endpoint URL
const endpoint = registry.buildEndpoint({
  networkId: "ethereum-mainnet",
  providerId: "alchemy",
  apiKey: "your-api-key",
});
console.log(endpoint); // "https://eth-mainnet.g.alchemy.com/v2/your-api-key"
```

## API Reference

### Registry Class

The main class that provides all functionality:

```typescript
import { Registry } from "@bastiencodes/registry";

// Create a custom registry instance
const customRegistry = new Registry(networks, providers);
```

### Default Registry Instance

A pre-configured registry with all supported networks and providers:

```typescript
import { registry } from "@bastiencodes/registry";
```

### Methods

- `getNetworks()` - Returns all available networks
- `getNetworkById(id)` - Returns a specific network by ID
- `getProviders()` - Returns all available providers
- `getProviderById(id)` - Returns a specific provider by ID
- `getProvidersForNetwork(networkId)` - Returns providers that support a network
- `getNetworksForProvider(providerId)` - Returns networks supported by a provider
- `buildEndpoint(config)` - Builds an endpoint URL for a provider-network combination
- `getProviderNetwork(config)` - Returns complete provider-network configuration

### Types

- `Network` - Network information (id, name, logo, chainId, isTestnet)
- `Provider` - Provider information (id, name, website, endpoint, networks, overrides)
- `EndpointConfig` - Configuration for building endpoints
- `ProviderNetwork` - Complete provider-network configuration
- `NetworkId` - Literal type for all supported network IDs
- `ProviderId` - Literal type for all supported provider IDs

## Advanced Usage

### Custom Registry Instance

```typescript
import { Registry, type Network, type Provider } from "@bastiencodes/registry";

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

const customRegistry = new Registry(customNetworks, customProviders);
```

### Complete Provider-Network Configuration

```typescript
const config = registry.getProviderNetwork({
  networkId: "arbitrum-mainnet",
  providerId: "alchemy",
  apiKey: "your-api-key",
});

console.log(config);
// {
//   provider: { id: "alchemy", name: "Alchemy", ... },
//   network: { id: "arbitrum-mainnet", name: "Arbitrum", ... },
//   endpoint: "https://arb-mainnet.g.alchemy.com/v2/your-api-key"
// }
```

### TypeScript Suggestions

The package provides excellent TypeScript support with literal types:

```typescript
// Try typing these in your IDE for suggestions:
registry.getNetworkById("ethereum-"); // Shows all Ethereum networks
registry.getProviderById("alc"); // Shows Alchemy
registry.getProvidersForNetwork("polygon-"); // Shows all Polygon networks

const config: EndpointConfig = {
  networkId: "bitcoin-", // Try typing for suggestions
  providerId: "quick", // Try typing for suggestions
  apiKey: "your-key",
};
```

## Supported Networks

The registry includes 100+ networks including:

- **Ethereum**: Mainnet, Sepolia, Holesky, Hoodi
- **Polygon**: Mainnet, Amoy, zkEVM
- **Arbitrum**: Mainnet, Nova, Sepolia
- **Bitcoin**: Mainnet, Testnet
- **Solana**: Mainnet, Devnet, Testnet
- **Base**: Mainnet, Sepolia
- **Optimism**: Mainnet, Sepolia
- **And many more...**

## Supported Providers

- **Alchemy**: 80+ networks
- **Infura**: 40+ networks
- **QuickNode**: 80+ networks
- **ThirdWeb**: 30+ networks
- **Blast**: 20+ networks
- **dRPC**: 60+ networks
- **Tenderly**: 70+ networks

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT

## Testing

To test all provider endpoints, see the [Testing Documentation](TESTING.md).

### Quick Setup for Testing

1. Copy the environment template:

   ```bash
   cp env.template .env
   ```

2. Add your API keys to the `.env` file

3. Run the endpoint tests:
   ```bash
   bun run test-endpoints
   ```
