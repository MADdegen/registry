import { registry } from "../src/index";
import { NetworkId, ProviderId } from "../src/types";

// API Keys - you can replace these with your actual keys or use .env
const API_KEYS: Record<ProviderId, string | undefined> = {
  alchemy: process.env.ALCHEMY_API_KEY,
  blast: process.env.BLAST_API_KEY,
  chainstack: process.env.CHAINSTACK_API_KEY,
  drpc: process.env.DRPC_API_KEY,
  infura: process.env.INFURA_API_KEY,
  quicknode: process.env.QUICKNODE_API_KEY,
  tenderly: process.env.TENDERLY_API_KEY,
  thirdweb: process.env.THIRDWEB_API_KEY,
};

interface TestResult {
  networkId: NetworkId;
  providerId: ProviderId;
  endpoint: string;
  success: boolean;
  response?: string;
  error?: string;
  responseTime?: number;
}

// Helper function to get network-specific RPC method and parameters
function getRpcMethod(networkId: NetworkId): {
  method: "GET" | "POST";
  path?: string;
  body?: string;
} {
  switch (networkId) {
    case "aptos-mainnet":
    case "aptos-testnet":
      return {
        method: "GET",
        path: "/v1",
      };

    case "bitcoin-mainnet":
    case "bitcoin-testnet":
    case "bitcoin-signet":
    case "dogecoin-mainnet":
    case "dogecoin-testnet":
      return {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "getblockcount",
          params: [],
        }),
      };

    case "axelar-mainnet":
    case "axelar-testnet":
    case "cosmos-mainnet":
    case "cosmos-testnet":
    case "osmosis-mainnet":
    case "osmosis-testnet":
    case "neutron-testnet":
      return {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "net_info",
          params: [],
        }),
      };

    case "celestia-mainnet":
      return {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "header.SyncState",
          params: [],
        }),
      };

    case "ethereum-beacon-mainnet":
    case "ethereum-beacon-hoodi":
    case "ethereum-beacon-holesky":
    case "ethereum-beacon-sepolia":
      return {
        method: "GET",
        path: "/eth/v1/beacon/genesis",
      };

    case "fuel-mainnet":
    case "fuel-sepolia":
      return {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          query: "{ nodeInfo { nodeVersion } }",
        }),
      };

    case "near-mainnet":
    case "near-testnet":
      return {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "network_info",
          params: [],
        }),
      };

    case "kusama-mainnet":
    case "polkadot-mainnet":
      return {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "rpc_methods",
          params: [],
        }),
      };

    case "ripple-mainnet":
    case "ripple-testnet":
      return {
        method: "POST",
        body: JSON.stringify({
          method: "ping",
          params: [{}],
        }),
      };

    case "solana-mainnet":
    case "solana-devnet":
    case "solana-testnet":
      return {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "getSlot",
          params: [],
        }),
      };

    case "stacks-mainnet":
    case "stacks-testnet":
      return {
        method: "GET",
        path: "/extended",
      };

    case "starknet-mainnet":
    case "starknet-sepolia":
      return {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "starknet_blockNumber",
          params: [],
        }),
      };

    case "stellar-mainnet":
    case "stellar-testnet":
      return {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "getNetwork",
        }),
      };

    case "sui-mainnet":
    case "sui-testnet":
      return {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "sui_getLatestCheckpointSequenceNumber",
          params: [],
        }),
      };

    case "ton-mainnet":
      return {
        method: "GET",
        path: "/getMasterchainInfo",
      };

    default:
      return {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "eth_blockNumber",
          params: [],
        }),
      };
  }
}

async function testEndpoint(
  networkId: NetworkId,
  providerId: ProviderId
): Promise<TestResult> {
  const startTime = Date.now();
  const apiKey = API_KEYS[providerId];

  if (!apiKey) {
    return {
      networkId,
      providerId,
      endpoint: "N/A",
      success: false,
      error: "No API key provided",
      responseTime: 0,
    };
  }

  try {
    const baseConfig = {
      networkId,
      providerId,
      apiKey,
    };
    // QuickNode requires an endpoint to be provided
    const config =
      providerId === "quicknode"
        ? { ...baseConfig, endpoint: process.env.QUICKNODE_ENDPOINT }
        : baseConfig;
    const baseEndpoint = registry.buildEndpoint(config);

    const { method: httpMethod, body, path } = getRpcMethod(networkId);
    const endpoint = path ? `${baseEndpoint}${path}` : baseEndpoint;

    const response = await fetch(endpoint, {
      method: httpMethod,
      headers: {
        "Content-Type": "application/json",
      },
      body,
    });

    const responseTime = Date.now() - startTime;

    if (!response.ok) {
      return {
        networkId,
        providerId,
        endpoint,
        success: false,
        error: `HTTP ${response.status}: ${response.statusText}`,
        responseTime,
      };
    }

    const data = await response.json();

    if (data.error) {
      return {
        networkId,
        providerId,
        endpoint,
        success: false,
        error: `RPC Error: ${data.error.message || JSON.stringify(data.error)}`,
        responseTime,
      };
    }

    return {
      networkId,
      providerId,
      endpoint,
      success: true,
      response: String(data.result),
      responseTime,
    };
  } catch (error) {
    const responseTime = Date.now() - startTime;
    return {
      networkId,
      providerId,
      endpoint: "N/A",
      success: false,
      error: error instanceof Error ? error.message : String(error),
      responseTime,
    };
  }
}

async function testAllEndpoints() {
  console.log(
    "🚀 Testing all provider endpoints with network-specific RPC methods...\n"
  );

  const results: TestResult[] = [];
  const providers = registry.getProviders();

  // Test each provider with their supported networks
  for (const provider of providers) {
    const providerId = provider.id;
    const apiKey = API_KEYS[providerId];

    // Skip provider if no API key is provided
    if (!apiKey) {
      console.log(
        `⏭️  Skipping ${provider.name} (${providerId}) - no API key provided`
      );
      continue;
    }

    console.log(`\n📡 Testing ${provider.name} (${providerId})...`);

    for (const networkId of provider.networks) {
      const network = registry.getNetworkById(networkId);
      if (!network) continue;

      console.log(`  Testing ${network.name} (${networkId})...`);

      const result = await testEndpoint(networkId, providerId);
      results.push(result);

      if (result.success) {
        console.log(
          `    ✅ Success: ${JSON.stringify(result.response, null, 2)} (${
            result.responseTime
          }ms)`
        );
      } else {
        console.log(
          `    ❌ Failed: ${result.error} (${result.responseTime}ms)`
        );
      }

      // Small delay to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    console.log("");
  }

  // Summary
  console.log("📊 Test Summary:");
  console.log("================");

  const successful = results.filter((r) => r.success);
  const failed = results.filter((r) => !r.success);

  console.log(`✅ Successful: ${successful.length}`);
  console.log(`❌ Failed: ${failed.length}`);
  console.log(
    `📈 Success Rate: ${((successful.length / results.length) * 100).toFixed(
      1
    )}%`
  );

  if (successful.length > 0) {
    const avgResponseTime =
      successful.reduce((sum, r) => sum + (r.responseTime || 0), 0) /
      successful.length;
    console.log(`⏱️  Average Response Time: ${avgResponseTime.toFixed(0)}ms`);
  }

  // Failed tests details
  if (failed.length > 0) {
    console.log("\n❌ Failed Tests:");
    failed.forEach((result) => {
      console.log(
        `  ${result.providerId} + ${result.networkId}: ${result.error}`
      );
    });
  }

  // Provider performance comparison
  console.log("\n🏆 Provider Performance:");
  const providerStats = providers.map((provider) => {
    const providerResults = results.filter((r) => r.providerId === provider.id);
    const successful = providerResults.filter((r) => r.success);
    const avgTime =
      successful.length > 0
        ? successful.reduce((sum, r) => sum + (r.responseTime || 0), 0) /
          successful.length
        : 0;

    return {
      provider: provider.name,
      successRate: `${(
        (successful.length / providerResults.length) *
        100
      ).toFixed(1)}%`,
      avgResponseTime: `${avgTime.toFixed(0)}ms`,
      totalTests: providerResults.length,
    };
  });

  providerStats.forEach((stat) => {
    console.log(
      `  ${stat.provider}: ${stat.successRate} success rate, ${stat.avgResponseTime} avg response time (${stat.totalTests} tests)`
    );
  });

  return results;
}

// Run the test
if (require.main === module) {
  testAllEndpoints().catch(console.error);
}

export { testAllEndpoints, testEndpoint, TestResult };
