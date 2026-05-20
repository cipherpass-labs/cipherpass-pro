# CipherPass Protocol

**Institutional-grade decentralized self-sovereign identity (SSI) architecture built on Stellar Soroban**

## Overview

CipherPass Protocol is a unified monorepo implementing a next-generation self-sovereign identity system that leverages the high-performance Stellar Soroban smart contract network. The protocol uses off-chain cryptographic signatures (Ed25519) to verify user identity claims and permanently locks non-transferable, soulbound authorization records directly to a user's Stellar ledger account without exposing raw personal data or causing on-chain storage bloat.

## Key Features

- **Self-Sovereign Identity (SSI)**: Users maintain complete control over their identity data
- **Off-Chain Cryptographic Verification**: Ed25519 signatures verify claims without exposing raw data
- **Soulbound Authorization Records**: Non-transferable credentials permanently locked to Stellar accounts
- **Stellar Soroban Integration**: High-performance smart contract platform
- **Privacy-Preserving**: Zero-knowledge proof capabilities for selective disclosure
- **Institutional-Grade**: Enterprise-ready security and compliance features

## Architecture

```
cipherpass-pro/
├── packages/
│   ├── sdk/              # TypeScript SDK for client integration
│   ├── crypto/           # Cryptographic primitives (Ed25519, ZK proofs)
│   └── cli/              # Command-line interface for developers
├── contracts/
│   └── identity/         # Soroban smart contracts
├── docs/                 # Documentation
└── examples/             # Integration examples
```

## Quick Start

### Prerequisites

- Node.js >= 18.0.0
- Rust >= 1.70.0 (for Soroban contracts)
- Soroban CLI

### Installation

```bash
# Clone the repository
git clone https://github.com/cipherpass-labs/cipherpass-pro.git
cd cipherpass-pro

# Install dependencies
npm install

# Build all packages
npm run build
```

### Usage

```typescript
import { CipherPassClient } from '@cipherpass/sdk';

const client = new CipherPassClient({
  network: 'testnet',
  secretKey: 'your-secret-key'
});

// Create an identity claim
const claim = await client.createIdentityClaim({
  type: 'institutional-verification',
  attributes: {
    institution: 'Example University',
    degree: 'Computer Science',
    year: 2024
  }
});

// Sign and verify off-chain
const signedClaim = await client.signClaim(claim);
const isValid = await client.verifyClaim(signedClaim);
```

## Smart Contracts

The Soroban smart contracts handle:

- Identity record registration
- Soulbound token minting and management
- Authorization verification
- Revocation registry

See `contracts/identity/` for contract implementation.

## Security

- Ed25519 cryptographic signatures
- Zero-knowledge proof support
- Non-transferable soulbound tokens
- Comprehensive audit trail

## Documentation

Full documentation is available at [docs.cipherpass.io](https://docs.cipherpass.io)

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT License - see [LICENSE](LICENSE) for details.

## Contact

- GitHub: https://github.com/cipherpass-labs/cipherpass-pro
- Website: https://cipherpass.io
