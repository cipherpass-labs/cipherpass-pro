# CipherPass Protocol Architecture

## Overview

CipherPass Protocol is a decentralized self-sovereign identity (SSI) architecture built on the Stellar Soroban smart contract network. The protocol uses off-chain cryptographic signatures to verify identity claims while permanently locking authorization records on-chain.

## Core Components

### 1. Identity Claims

Identity claims are off-chain data structures that contain:
- **Claim ID**: Unique identifier
- **Claim Type**: Type of verification (institutional, identity, credential, etc.)
- **Issuer**: Stellar address of the issuing authority
- **Subject**: Stellar address of the identity owner
- **Attributes**: Verified attributes (hashed for privacy)
- **Timestamps**: Issuance and expiration times
- **Nonce**: Cryptographic nonce for uniqueness

### 2. Cryptographic Signatures

All claims are signed using Ed25519:
- **Signing**: Claims are signed by the issuer's private key
- **Verification**: Anyone can verify the signature using the issuer's public key
- **Privacy**: Raw attributes are never exposed on-chain

### 3. Soulbound Records

Soulbound authorization records are permanently locked to a Stellar account:
- **Non-transferable**: Cannot be transferred between accounts
- **Immutable**: Once registered, the record cannot be modified
- **Revocable**: Issuers can revoke records with reason
- **Efficient**: Only hashes and metadata stored on-chain

### 4. Smart Contract

The Soroban smart contract handles:
- Record registration and verification
- Soulbound token management
- Revocation registry
- Query operations

## Data Flow

### Claim Creation

1. Issuer creates an identity claim with attributes
2. Claim is hashed for privacy
3. Issuer signs the claim with Ed25519
4. Signed claim can be shared off-chain

### Registration

1. Subject submits signed claim to smart contract
2. Contract verifies the signature (off-chain)
3. Soulbound record is minted and locked to subject's account
4. Record ID is added to subject's claim registry

### Verification

1. Verifier requests proof of claim
2. Subject provides signed claim and on-chain record
3. Verifier checks:
   - Signature validity
   - On-chain record existence
   - Revocation status
   - Expiration (if applicable)

## Security Properties

### Privacy

- Raw personal data never touches the blockchain
- Only cryptographic hashes are stored on-chain
- Selective disclosure via zero-knowledge proofs

### Integrity

- Ed25519 signatures prevent tampering
- Soulbound records prevent unauthorized transfers
- Immutable on-chain storage provides audit trail

### Availability

- Stellar network provides high availability
- Decentralized architecture prevents single points of failure
- Off-chain claims can be verified independently

## Scalability

### Off-Chain Verification

- Claim verification happens off-chain
- Reduces on-chain transaction costs
- Enables high-throughput verification

### Efficient Storage

- Only essential metadata stored on-chain
- Merkle trees for batch verification
- Minimal storage footprint per claim

## Integration Points

### Stellar Soroban

- Smart contract deployment
- Transaction submission
- Account management
- Fee handling

### Ed25519 Cryptography

- Key generation
- Signing operations
- Signature verification
- Key management

### Zero-Knowledge Proofs

- Selective disclosure
- Privacy-preserving verification
- Attribute proving without revealing

## Future Enhancements

- [ ] Zero-knowledge proof integration
- [ ] Batch verification
- [ ] Cross-chain compatibility
- [ ] Mobile wallet integration
- [ ] Institutional compliance features
