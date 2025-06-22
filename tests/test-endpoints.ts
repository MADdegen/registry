import { registry } from "../src/index";
import { NetworkId, ProviderId } from "../src/types";

// API Keys - you can replace these with your actual keys or use .env
const API_KEYS: Record<ProviderId, string | undefined> = {
  infura: process.env.INFURA_API_KEY,
  alchemy: process.env.ALCHEMY_API_KEY,
  quicknode: process.env.QUICKNODE_API_KEY,
  thirdweb: process.env.THIRDWEB_API_KEY,
  blast: process.env.BLAST_API_KEY,
  drpc: process.env.DRPC_API_KEY,
  tenderly: process.env.TENDERLY_API_KEY,
};

interface TestResult {
  networkId: NetworkId;
  providerId: ProviderId;
  endpoint: string;
  success: boolean;
  blockNumber?: string;
  error?: string;
  responseTime?: number;
}

// Helper function to get network-specific RPC method and parameters
function getRpcMethod(networkId: NetworkId): { method: string; params: any[] } {
  switch (networkId) {
    case "starknet-mainnet":
    case "starknet-sepolia":
      return { method: "starknet_blockNumber", params: [] };

    case "solana-mainnet":
    case "solana-devnet":
    case "solana-testnet":
      return { method: "getSlot", params: [] };

    case "bitcoin-mainnet":
    case "bitcoin-testnet":
    case "bitcoin-signet":
      return { method: "getblockcount", params: [] };

    default:
      return { method: "eth_blockNumber", params: [] };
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
    const endpoint = registry.buildEndpoint(config);

    const rpcMethod = getRpcMethod(networkId);

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        method: rpcMethod.method,
        params: rpcMethod.params,
        id: 1,
      }),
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
      blockNumber: String(data.result),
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
        const rpcMethod = getRpcMethod(networkId);
        console.log(
          `    ✅ Success: ${rpcMethod.method} = ${result.blockNumber} (${result.responseTime}ms)`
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
