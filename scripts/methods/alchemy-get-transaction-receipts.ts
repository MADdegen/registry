import { makeRpcRequest } from "../utils/rpc";

export interface AlchemyTransactionReceiptsResult {
  provider: string;
  method: string;
  blockNumber: number;
  latency: number;
  success: boolean;
  error?: string;
}

export async function testAlchemyGetTransactionReceipts(
  endpoint: string,
  provider: string,
  blockNumber: number
): Promise<AlchemyTransactionReceiptsResult | null> {
  // Only test for Alchemy providers
  if (!provider.includes("alchemy")) {
    return null;
  }

  const result = await makeRpcRequest(
    endpoint,
    "alchemy_getTransactionReceipts",
    [{ blockNumber: `0x${blockNumber.toString(16)}` }]
  );

  return {
    provider,
    method: "alchemy_getTransactionReceipts",
    blockNumber,
    latency: result.latency,
    success: result.success,
    error: result.error,
  };
}
