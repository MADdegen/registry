import { BlockReceiptsResult } from "./methods/eth-get-block-receipts";
import { AlchemyTransactionReceiptsResult } from "./methods/alchemy-get-transaction-receipts";
import { BatchTransactionReceiptResult } from "./methods/batch-eth-get-transaction-receipt";

export type LatencyResult =
  | BlockReceiptsResult
  | AlchemyTransactionReceiptsResult
  | BatchTransactionReceiptResult;

export interface LatencyStats {
  method: string;
  provider: string;
  count: number;
  successCount: number;
  avgLatency: number;
  minLatency: number;
  maxLatency: number;
  p50Latency: number;
  p90Latency: number;
  successRate: number;
}

export interface ProviderConfig {
  id: string;
  apiKey?: string;
  endpoint?: string;
}
