# Testing

This directory contains testing utilities for the registry package.

## Endpoint Testing

The `test-endpoints.ts` script tests all provider endpoints with `eth_blockNumber` calls to verify connectivity and performance.

### Setup

1. **Create environment file**:

   ```bash
   cp env.template .env
   ```

2. **Configure API Keys** in your `.env` file:

   ```env
   # Infura API Key
   INFURA_API_KEY=your-infura-api-key-here

   # Alchemy API Key
   ALCHEMY_API_KEY=your-alchemy-api-key-here

   # QuickNode API Key
   QUICKNODE_API_KEY=your-quicknode-api-key-here

   # ThirdWeb API Key
   THIRDWEB_API_KEY=your-thirdweb-api-key-here

   # Blast API Key
   BLAST_API_KEY=your-blast-api-key-here

   # dRPC API Key
   DRPC_API_KEY=your-drpc-api-key-here

   # Tenderly API Key
   TENDERLY_API_KEY=your-tenderly-api-key-here
   ```

3. **Get your API keys** from:
   - [Infura](https://infura.io/)
   - [Alchemy](https://alchemy.com/)
   - [QuickNode](https://quicknode.com/)
   - [ThirdWeb](https://thirdweb.com/)
   - [Blast](https://blastapi.io/)
   - [dRPC](https://drpc.org/)
   - [Tenderly](https://tenderly.co/)

### Running Tests

```bash
# Run endpoint tests
bun run test-endpoints

# Or run directly
bun run tests/test-endpoints.ts
```

### Features

- **Comprehensive Testing**: Tests all provider-network combinations
- **Performance Metrics**: Measures response times and success rates
- **Detailed Reporting**: Shows which endpoints work and which fail
- **Rate Limiting Protection**: Includes delays between requests
- **Error Handling**: Captures and reports various types of errors

### Output

The script provides:

- Real-time progress for each provider
- Success/failure status for each endpoint
- Overall success rate and average response time
- Provider performance comparison
- Detailed error messages for failed endpoints

### Example Output

```
🚀 Testing all provider endpoints with eth_blockNumber...

📡 Testing Infura (infura)...
  Testing Ethereum (ethereum-mainnet)...
    ✅ Success: Block 0x1234567 (245ms)

📊 Test Summary:
================
✅ Successful: 45
❌ Failed: 3
📈 Success Rate: 93.8%
⏱️ Average Response Time: 234ms

🏆 Provider Performance:
  Infura: 95.2% success rate, 245ms avg response time (21 tests)
  Alchemy: 100.0% success rate, 189ms avg response time (18 tests)
```
