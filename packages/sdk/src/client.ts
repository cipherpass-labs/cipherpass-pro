/**
 * CipherPass Protocol Client
 * Main client for interacting with the CipherPass Protocol
 */

import { Keypair, SorobanRpc } from '@stellar/stellar-sdk';
import { Ed25519Signer } from './signer';
import { IdentityClaim, SignedClaim, ClaimType, ClientConfig, ClaimVerificationResult } from './types';

export class CipherPassClient {
  private signer: Ed25519Signer;
  private rpc: SorobanRpc.Server;
  private keypair?: Keypair;

  constructor(config: ClientConfig) {
    this.signer = new Ed25519Signer();
    
    const rpcUrl = config.rpcUrl || 
      (config.network === 'mainnet' 
        ? 'https://rpc.mainnet.stellar.org' 
        : 'https://rpc.testnet.stellar.org');
    
    this.rpc = new SorobanRpc.Server(rpcUrl, {
      allowHttp: config.network === 'local'
    });

    if (config.secretKey) {
      this.keypair = Keypair.fromSecret(config.secretKey);
    }
  }

  /**
   * Create a new identity claim
   */
  async createIdentityClaim(params: {
    type: ClaimType;
    issuer: string;
    subject: string;
    attributes: Record<string, unknown>;
    expiresAt?: number;
  }): Promise<IdentityClaim> {
    const claim: IdentityClaim = {
      id: this.generateClaimId(),
      type: params.type,
      issuer: params.issuer,
      subject: params.subject,
      issuedAt: Date.now(),
      expiresAt: params.expiresAt,
      attributes: params.attributes,
      nonce: this.generateNonce()
    };

    return claim;
  }

  /**
   * Sign an identity claim using Ed25519
   */
  async signClaim(claim: IdentityClaim): Promise<SignedClaim> {
    if (!this.keypair) {
      throw new Error('No keypair configured. Provide secretKey in config.');
    }

    const claimHash = this.hashClaim(claim);
    const signature = this.signer.sign(claimHash, this.keypair.secret());

    return {
      ...claim,
      signature,
      publicKey: this.keypair.publicKey()
    };
  }

  /**
   * Verify a signed claim
   */
  async verifyClaim(signedClaim: SignedClaim): Promise<ClaimVerificationResult> {
    try {
      const claimHash = this.hashClaim(signedClaim);
      const isValid = this.signer.verify(
        claimHash,
        signedClaim.signature,
        signedClaim.publicKey
      );

      if (!isValid) {
        return { isValid: false, error: 'Invalid signature' };
      }

      // Check expiration
      if (signedClaim.expiresAt && signedClaim.expiresAt < Date.now()) {
        return { isValid: false, error: 'Claim has expired' };
      }

      return { isValid: true, claim: signedClaim };
    } catch (error) {
      return { 
        isValid: false, 
        error: error instanceof Error ? error.message : 'Verification failed' 
      };
    }
  }

  /**
   * Register a soulbound authorization record on-chain
   */
  async registerSoulboundRecord(signedClaim: SignedClaim): Promise<string> {
    if (!this.keypair) {
      throw new Error('No keypair configured. Provide secretKey in config.');
    }

    // This would interact with the Soroban smart contract
    // Implementation depends on contract deployment
    const contractId = process.env.CIPHERPASS_CONTRACT_ID;
    if (!contractId) {
      throw new Error('CIPHERPASS_CONTRACT_ID environment variable not set');
    }

    // TODO: Implement contract interaction
    throw new Error('Contract interaction not yet implemented');
  }

  private generateClaimId(): string {
    return `claim_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private generateNonce(): string {
    return Math.random().toString(36).substr(2, 32);
  }

  private hashClaim(claim: IdentityClaim): Buffer {
    const claimString = JSON.stringify({
      id: claim.id,
      type: claim.type,
      issuer: claim.issuer,
      subject: claim.subject,
      issuedAt: claim.issuedAt,
      expiresAt: claim.expiresAt,
      attributes: claim.attributes,
      nonce: claim.nonce
    });

    return Buffer.from(claimString);
  }
}
