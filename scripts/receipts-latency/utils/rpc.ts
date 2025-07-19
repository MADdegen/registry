// Make RPC request and measure latency
export async function makeRpcRequest(
  endpoint: string,
  method: string,
  params: any[]
): Promise<{ success: boolean; latency: number; error?: string; data?: any }> {
  const startTime = Date.now();

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method,
        params,
      }),
    });

    const data = await response.json();
    const latency = Date.now() - startTime;

    if (data.error) {
      return { success: false, latency, error: JSON.stringify(data.error) };
    }

    return { success: true, latency, data };
  } catch (error) {
    const latency = Date.now() - startTime;
    return {
      success: false,
      latency,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

// Get transactions from a block
export async function getBlockTransactions(
  endpoint: string,
  blockNumber: number
): Promise<string[]> {
  const result = await makeRpcRequest(endpoint, "eth_getBlockByNumber", [
    `0x${blockNumber.toString(16)}`,
    false,
  ]);

  if (result.success && result.data?.result?.transactions) {
    return result.data.result.transactions;
  }

  return [];
}

// Create batch request for transaction receipts
export function createBatchRequest(txHashes: string[]): string {
  const batch = txHashes.map((hash, index) => ({
    jsonrpc: "2.0",
    id: index + 1,
    method: "eth_getTransactionReceipt",
    params: [hash],
  }));

  return JSON.stringify(batch);
}

// Make batch RPC request
export async function makeBatchRpcRequest(
  endpoint: string,
  txHashes: string[]
): Promise<{ success: boolean; latency: number; error?: string; data?: any }> {
  const startTime = Date.now();

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: createBatchRequest(txHashes),
    });

    const data = await response.json();
    const latency = Date.now() - startTime;

    if (Array.isArray(data) && data.some((item) => item.error)) {
      return { success: false, latency, error: "Batch request had errors" };
    }

    return { success: true, latency, data };
  } catch (error) {
    const latency = Date.now() - startTime;
    return {
      success: false,
      latency,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}
