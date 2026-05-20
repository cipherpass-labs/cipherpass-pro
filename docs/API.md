# CipherPass Protocol API Reference

## SDK API

### CipherPassClient

Main client for interacting with the CipherPass Protocol.

#### Constructor

```typescript
new CipherPassClient(config: ClientConfig)
```

**Parameters:**
- `config.network`: 'mainnet' | 'testnet' | 'local'
- `config.secretKey`: Optional Stellar secret key
- `config.rpcUrl`: Optional custom RPC URL

#### Methods

##### createIdentityClaim

```typescript
async createIdentityClaim(params: {
  type: ClaimType;
  issuer: string;
  subject: string;
  attributes: Record<string, unknown>;
  expiresAt?: number;
}): Promise<IdentityClaim>
```

Creates a new identity claim.

**Parameters:**
- `type`: Type of claim (institutional-verification, identity-verification, etc.)
- `issuer`: Stellar address of the issuer
- `subject`: Stellar address of the subject
- `attributes`: Claim attributes
- `expiresAt`: Optional expiration timestamp

**Returns:** `IdentityClaim`

##### signClaim

```typescript
async signClaim(claim: IdentityClaim): Promise<SignedClaim>
```

Signs an identity claim using Ed25519.

**Parameters:**
- `claim`: The identity claim to sign

**Returns:** `SignedClaim`

##### verifyClaim

```typescript
async verifyClaim(signedClaim: SignedClaim): Promise<ClaimVerificationResult>
```

Verifies a signed claim.

**Parameters:**
- `signedClaim`: The signed claim to verify

**Returns:** `ClaimVerificationResult`

##### registerSoulboundRecord

```typescript
async registerSoulboundRecord(signedClaim: SignedClaim): Promise<string>
```

Registers a soulbound authorization record on-chain.

**Parameters:**
- `signedClaim`: The signed claim to register

**Returns:** Transaction hash

## Crypto API

### Ed25519 Operations

#### generateKeyPair

```typescript
function generateKeyPair(): Ed25519KeyPair
```

Generates a new Ed25519 keypair.

**Returns:** `{ publicKey: Uint8Array, secretKey: Uint8Array }`

#### sign

```typescript
function sign(data: Uint8Array, secretKey: Uint8Array): Uint8Array
```

Signs data using Ed25519.

**Parameters:**
- `data`: Data to sign
- `secretKey`: Secret key for signing

**Returns:** Signature

#### verify

```typescript
function verify(
  data: Uint8Array,
  signature: Uint8Array,
  publicKey: Uint8Array
): boolean
```

Verifies an Ed25519 signature.

**Parameters:**
- `data`: Original data
- `signature`: Signature to verify
- `publicKey`: Public key for verification

**Returns:** `true` if valid, `false` otherwise

### Utility Functions

#### hashData

```typescript
function hashData(data: string | Buffer): Buffer
```

Hashes data using SHA-256.

**Parameters:**
- `data`: Data to hash

**Returns:** Hash buffer

#### generateNonce

```typescript
function generateNonce(length?: number): string
```

Generates a cryptographically secure random nonce.

**Parameters:**
- `length`: Length in bytes (default: 32)

**Returns:** Hex-encoded nonce

## Smart Contract API

### Soroban Contract Methods

#### initialize

```rust
fn initialize(env: Env, admin: Address)
```

Initializes the contract with an admin address.

#### register_soulbound_record

```rust
fn register_soulbound_record(
  env: Env,
  claim: IdentityClaim,
  signature: Bytes,
  issuer_public_key: Bytes
) -> SoulboundRecord
```

Registers a soulbound authorization record.

#### get_soulbound_record

```rust
fn get_soulbound_record(env: Env, claim_id: Bytes) -> Option<SoulboundRecord>
```

Retrieves a soulbound record by claim ID.

#### get_user_records

```rust
fn get_user_records(env: Env, user: Address) -> Vec<SoulboundRecord>
```

Retrieves all soulbound records for a user.

#### revoke_record

```rust
fn revoke_record(
  env: Env,
  claim_id: Bytes,
  reason: String,
  admin: Address
) -> SoulboundRecord
```

Revokes a soulbound record (admin or issuer only).

#### verify_record

```rust
fn verify_record(env: Env, claim_id: Bytes) -> bool
```

Verifies if a record is valid and not revoked.

## CLI API

### Commands

#### cipherpass generate-keypair

Generates a new Ed25519 keypair.

```bash
cipherpass generate-keypair
```

#### cipherpass create-claim

Creates a new identity claim.

```bash
cipherpass create-claim \
  --type institutional-verification \
  --issuer G... \
  --subject G... \
  --attributes '{"institution":"Example University"}'
```

#### cipherpass verify-claim

Verifies a signed claim.

```bash
cipherpass verify-claim --file claim.json
```

#### cipherpass deploy-contract

Deploys the identity contract.

```bash
cipherpass deploy-contract --network testnet --secret S...
```

## Type Definitions

### IdentityClaim

```typescript
interface IdentityClaim {
  id: string;
  type: ClaimType;
  issuer: string;
  subject: string;
  issuedAt: number;
  expiresAt?: number;
  attributes: Record<string, unknown>;
  nonce: string;
}
```

### SignedClaim

```typescript
interface SignedClaim extends IdentityClaim {
  signature: string;
  publicKey: string;
}
```

### ClaimType

```typescript
enum ClaimType {
  INSTITUTIONAL_VERIFICATION = 'institutional-verification',
  IDENTITY_VERIFICATION = 'identity-verification',
  CREDENTIAL_VERIFICATION = 'credential-verification',
  ACCESS_CONTROL = 'access-control',
  CUSTOM = 'custom'
}
```

### ClaimVerificationResult

```typescript
interface ClaimVerificationResult {
  isValid: boolean;
  claim?: IdentityClaim;
  error?: string;
}
```
