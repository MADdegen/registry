# Block Latency Test Scripts

This directory contains refactored scripts for testing Ethereum RPC method latencies across different providers.

## Structure

```
scripts/
├── block-latency-test.ts          # Main test runner
├── methods/                       # Individual method implementations
│   ├── eth-get-block-receipts.ts
│   ├── alchemy-get-transaction-receipts.ts
│   └── batch-eth-get-transaction-receipt.ts
├── utils/                         # Shared utilities
│   ├── rpc.ts                     # RPC request utilities
│   └── stats.ts                   # Statistics calculation
├── types.ts                       # Shared type definitions
└── README.md                      # This file
```

## Methods

### 1. `eth_getBlockReceipts`

- **File**: `methods/eth-get-block-receipts.ts`
- **Description**: Tests the standard Ethereum method for getting block receipts
- **Supported by**: All providers

### 2. `alchemy_getTransactionReceipts`

- **File**: `methods/alchemy-get-transaction-receipts.ts`
- **Description**: Tests Alchemy's proprietary method for getting transaction receipts
- **Supported by**: Alchemy providers only

### 3. `batch_eth_getTransactionReceipt`

- **File**: `methods/batch-eth-get-transaction-receipt.ts`
- **Description**: Tests batch requests for transaction receipts
- **Supported by**: All providers

## Usage

1. **Configure API Keys**: Set environment variables in your `.env` file
2. **Run the Test**: `bun run scripts/block-latency-test.ts`
3. **Configure Test Parameters**: Edit the configuration in the main script

## Benefits of Refactoring

- **Modularity**: Each method is isolated and can be tested independently
- **Maintainability**: Easy to add new methods or modify existing ones
- **Reusability**: Utilities can be shared across different test scripts
- **Type Safety**: Strong typing throughout the codebase
