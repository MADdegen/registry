import { makeRpcRequest } from "../utils/rpc";

export interface BlockReceiptsResult {
  provider: string;
  method: string;
  blockNumber: number;
  latency: number;
  success: boolean;
  error?: string;
}

export async function testEthGetBlockReceipts(
  endpoint: string,
  provider: string,
  blockNumber: number
): Promise<BlockReceiptsResult> {
  const result = await makeRpcRequest(endpoint, "eth_getBlockReceipts", [
    `0x${blockNumber.toString(16)}`,
  ]);

  return {
    provider,
    method: "eth_getBlockReceipts",
    blockNumber,
    latency: result.latency,
    success: result.success,
    error: result.error,
  };
}
