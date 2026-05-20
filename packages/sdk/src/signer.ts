/**
 * Ed25519 Signer
 * Handles Ed25519 cryptographic signing operations
 */

import { Keypair } from '@stellar/stellar-sdk';

export class Ed25519Signer {
  /**
   * Sign data using Ed25519
   */
  sign(data: Buffer, secretKey: string): string {
    const keypair = Keypair.fromSecret(secretKey);
    const signature = keypair.sign(data);
    return signature.toString('hex');
  }

  /**
   * Verify a signature
   */
  verify(data: Buffer, signature: string, publicKey: string): boolean {
    try {
      const keypair = Keypair.fromPublicKey(publicKey);
      const signatureBuffer = Buffer.from(signature, 'hex');
      return keypair.verify(data, signatureBuffer);
    } catch {
      return false;
    }
  }

  /**
   * Generate a new keypair
   */
  generateKeypair(): { publicKey: string; secretKey: string } {
    const keypair = Keypair.random();
    return {
      publicKey: keypair.publicKey(),
      secretKey: keypair.secret()
    };
  }
}
