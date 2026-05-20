/**
 * Type definitions for CipherPass Protocol
 */

export enum ClaimType {
  INSTITUTIONAL_VERIFICATION = 'institutional-verification',
  IDENTITY_VERIFICATION = 'identity-verification',
  CREDENTIAL_VERIFICATION = 'credential-verification',
  ACCESS_CONTROL = 'access-control',
  CUSTOM = 'custom'
}

export interface IdentityClaim {
  id: string;
  type: ClaimType;
  issuer: string;
  subject: string;
  issuedAt: number;
  expiresAt?: number;
  attributes: Record<string, unknown>;
  nonce: string;
}

export interface SignedClaim extends IdentityClaim {
  signature: string;
  publicKey: string;
}

export interface ClaimVerificationResult {
  isValid: boolean;
  claim?: IdentityClaim;
  error?: string;
}

export interface StellarAccount {
  publicKey: string;
  secretKey?: string;
}

export interface ClientConfig {
  network: 'mainnet' | 'testnet' | 'local';
  secretKey?: string;
  rpcUrl?: string;
}
