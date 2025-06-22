# Endpoint Testing Script

This script tests all provider endpoints with `eth_blockNumber` calls to verify connectivity and performance.

## Setup

### 1. Install dependencies

```bash
bun install
```

### 2. Configure API Keys

Create a `.env` file in the root directory with your API keys:

```bash
cp env.template .env
```

Then edit the `.env` file with your actual API keys:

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

**Get your API keys from:**

- [Infura](https://infura.io/)
- [Alchemy](https://alchemy.com/)
- [QuickNode](https://quicknode.com/)
- [ThirdWeb](https://thirdweb.com/)
- [Blast](https://blastapi.io/)
- [dRPC](https://drpc.org/)
- [Tenderly](https://tenderly.co/)

### 3. Run the test

```bash
bun run test-endpoints
```

## Features

- **Comprehensive Testing**: Tests all provider-network combinations
- **Performance Metrics**: Measures response times and success rates
- **Detailed Reporting**: Shows which endpoints work and which fail
- **Rate Limiting Protection**: Includes delays between requests
- **Error Handling**: Captures and reports various types of errors

## Output

The script provides:

1. **Real-time Progress**: Shows testing progress for each provider
2. **Success/Failure Status**: Immediate feedback for each endpoint
3. **Summary Statistics**: Overall success rate and average response time
4. **Provider Comparison**: Performance comparison across providers
5. **Error Details**: Specific error messages for failed endpoints

## Example Output

```
🚀 Testing all provider endpoints with eth_blockNumber...

📡 Testing Infura (infura)...
  Testing Ethereum (ethereum-mainnet)...
    ✅ Success: Block 0x1234567 (245ms)
  Testing Polygon (polygon-mainnet)...
    ✅ Success: Block 0xabcdef (189ms)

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

## Customization

You can modify the script in `tests/endpoint-testing.ts` to:

- **Test specific networks**: Filter by network IDs
- **Test specific providers**: Filter by provider IDs
- **Change RPC method**: Use different methods like `eth_getBalance`
- **Adjust delays**: Modify the rate limiting delay
- **Export results**: Save results to JSON/CSV files

## Troubleshooting

- **Missing API Keys**: Ensure all required API keys are set in `.env`
- **Rate Limiting**: Increase the delay between requests if you hit rate limits
- **Network Issues**: Check your internet connection and firewall settings
- **Invalid Endpoints**: Verify that the registry data is up to date

## File Structure

```
tests/
├── README.md              # Detailed testing documentation
└── endpoint-testing.ts    # Main endpoint testing script
```
