#!/usr/bin/env bun

import { registry } from "../../src/index";
import { NetworkId } from "../../src/types";
import { testEthGetBlockReceipts } from "./methods/eth-get-block-receipts";
import { testAlchemyGetTransactionReceipts } from "./methods/alchemy-get-transaction-receipts";
import { testBatchEthGetTransactionReceipt } from "./methods/batch-eth-get-transaction-receipt";
import { calculateStats } from "./utils/stats";
import { LatencyResult } from "./types";

// Load environment variables
require("dotenv").config();

// Quicknode endpoint (if using custom endpoint)
const QUICKNODE_ENDPOINT = process.env.QUICKNODE_ENDPOINT;

// API Keys - configure these in your environment
const API_KEYS: Partial<Record<string, string>> = {
  alchemy: process.env.ALCHEMY_API_KEY,
  alchemyip: "random",
  quicknode: process.env.QUICKNODE_API_KEY,
  drpc: process.env.DRPC_API_KEY,
  blast: process.env.BLAST_API_KEY,
};

async function testBlock(
  endpoint: string,
  provider: string,
  blockNumber: number
): Promise<LatencyResult[]> {
  const results: LatencyResult[] = [];

  console.log(`  Testing block ${blockNumber}...`);

  // 1. Test eth_getBlockReceipts
  const blockReceiptsResult = await testEthGetBlockReceipts(
    endpoint,
    provider,
    blockNumber
  );
  results.push(blockReceiptsResult);

  // 2. Test alchemy_getTransactionReceipts (only for Alchemy)
  const alchemyResult = await testAlchemyGetTransactionReceipts(
    endpoint,
    provider,
    blockNumber
  );
  if (alchemyResult) {
    results.push(alchemyResult);
  }

  // 3. Test batch eth_getTransactionReceipt
  const batchResult = await testBatchEthGetTransactionReceipt(
    endpoint,
    provider,
    blockNumber
  );
  results.push(batchResult);

  return results;
}

async function runBlockLatencyTest(): Promise<void> {
  console.log("🚀 Starting Ethereum Mainnet Block Latency Test\n");

  // Configuration
  const networkId: NetworkId = "ethereum-mainnet";
  const providers: string[] = [
    "alchemy",
    "alchemyip",
    "quicknode",
    "drpc",
    "blast",
  ];
  const startBlock = 15_000_000;
  const endBlock = 15_000_100;
  const blockStep = 1;

  const allResults: LatencyResult[] = [];

  // Debug: Show which providers have API keys
  console.log("🔑 Provider Configuration:");
  for (const providerId of providers) {
    const apiKey = API_KEYS[providerId];
    const hasEndpoint =
      providerId === "quicknode" ? !!QUICKNODE_ENDPOINT : !!apiKey;
    console.log(
      `  ${providerId}: ${hasEndpoint ? "✅" : "❌"} ${
        hasEndpoint ? "Configured" : "Missing API key/endpoint"
      }`
    );
  }
  console.log("");

  // Test each provider
  for (const providerId of providers) {
    const apiKey = API_KEYS[providerId];

    if (!apiKey && providerId !== "alchemyip") {
      console.log(`⚠️  Skipping ${providerId} - no API key provided`);
      continue;
    }

    let endpoint: string;

    if (providerId === "alchemyip") {
      endpoint = "http://162.19.222.174:8545";
    } else {
      endpoint = registry.buildEndpoint({
        networkId,
        providerId: providerId as any,
        apiKey,
        endpoint: providerId === "quicknode" ? QUICKNODE_ENDPOINT : undefined,
      });
    }

    console.log(`📡 Testing ${providerId.toUpperCase()}`);
    console.log(`   Endpoint: ${endpoint}`);

    // Test each block
    for (
      let blockNumber = startBlock;
      blockNumber <= endBlock;
      blockNumber += blockStep
    ) {
      try {
        const blockResults = await testBlock(endpoint, providerId, blockNumber);
        allResults.push(...blockResults);

        // Add small delay between blocks to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 100));
      } catch (error) {
        console.error(`     ❌ Error testing block ${blockNumber}:`, error);
      }
    }

    console.log("");
  }

  // Calculate and display statistics
  console.log("📊 Results Summary\n");

  const stats = calculateStats(allResults);

  if (stats.length === 0) {
    console.log("❌ No successful results to display");
    return;
  }

  // Display results in a table format
  const tableData = stats.map((stat) => ({
    Provider: stat.provider,
    Method: stat.method,
    "Success Rate": `${stat.successRate}%`,
    "Min (ms)": stat.minLatency,
    "Avg (ms)": stat.avgLatency,
    "P50 (ms)": stat.p50Latency,
    "P90 (ms)": stat.p90Latency,
    "Max (ms)": stat.maxLatency,
  }));

  console.table(tableData);

  console.log("\n✅ Test completed!");
}

// Run the test if this file is executed directly
if (require.main === module) {
  runBlockLatencyTest().catch(console.error);
}
