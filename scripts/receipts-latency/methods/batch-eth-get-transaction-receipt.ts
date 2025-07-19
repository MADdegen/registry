import { getBlockTransactions, makeBatchRpcRequest } from "../utils/rpc";

export interface BatchTransactionReceiptResult {
  provider: string;
  method: string;
  blockNumber: number;
  latency: number;
  success: boolean;
  error?: string;
  txCount: number;
}

export async function testBatchEthGetTransactionReceipt(
  endpoint: string,
  provider: string,
  blockNumber: number
): Promise<BatchTransactionReceiptResult> {
  // Get transactions from the block
  const txHashes = await getBlockTransactions(endpoint, blockNumber);

  if (txHashes.length === 0) {
    console.error(`No transactions found in block ${blockNumber}`);
    return {
      provider,
      method: "batch_eth_getTransactionReceipt",
      blockNumber,
      latency: 0,
      success: false,
      error: "No transactions found in block",
      txCount: 0,
    };
  }

  // Make batch request for transaction receipts
  const result = await makeBatchRpcRequest(endpoint, txHashes);

  return {
    provider,
    method: "batch_eth_getTransactionReceipt",
    blockNumber,
    latency: result.latency,
    success: result.success,
    error: result.error,
    txCount: txHashes.length,
  };
}
