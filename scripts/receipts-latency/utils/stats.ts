import { LatencyResult, LatencyStats } from "../types";

export function calculateStats(results: LatencyResult[]): LatencyStats[] {
  const statsMap = new Map<string, LatencyResult[]>();

  // Group results by provider and method
  for (const result of results) {
    const key = `${result.provider}.${result.method}`;
    if (!statsMap.has(key)) {
      statsMap.set(key, []);
    }
    statsMap.get(key)!.push(result);
  }

  const stats: LatencyStats[] = [];

  for (const [key, methodResults] of statsMap) {
    const [provider, method] = key.split(".", 2);
    const latencies = methodResults
      .filter((r) => r.success)
      .map((r) => r.latency)
      .sort((a, b) => a - b);

    const successCount = latencies.length;
    const totalCount = methodResults.length;

    if (successCount === 0) {
      stats.push({
        method,
        provider,
        count: totalCount,
        successCount: 0,
        avgLatency: 0,
        minLatency: 0,
        maxLatency: 0,
        p50Latency: 0,
        p90Latency: 0,
        successRate: 0,
      });
      continue;
    }

    const avgLatency =
      latencies.reduce((sum, lat) => sum + lat, 0) / successCount;
    const minLatency = latencies[0];
    const maxLatency = latencies[latencies.length - 1];
    const p50Index = Math.floor(successCount * 0.5);
    const p90Index = Math.floor(successCount * 0.9);
    const p50Latency = latencies[p50Index];
    const p90Latency = latencies[p90Index];
    const successRate = (successCount / totalCount) * 100;

    stats.push({
      method,
      provider,
      count: totalCount,
      successCount,
      avgLatency: Math.round(avgLatency),
      minLatency,
      maxLatency,
      p50Latency,
      p90Latency,
      successRate: Math.round(successRate * 100) / 100,
    });
  }

  return stats.sort((a, b) => {
    // Sort by provider first, then by method
    if (a.provider !== b.provider) {
      return a.provider.localeCompare(b.provider);
    }
    return a.method.localeCompare(b.method);
  });
}
