/**
 * Ed25519 cryptographic operations
 */

import * as nacl from 'tweetnacl';

export interface Ed25519KeyPair {
  publicKey: Uint8Array;
  secretKey: Uint8Array;
}

/**
 * Generate a new Ed25519 keypair
 */
export function generateKeyPair(): Ed25519KeyPair {
  const keyPair = nacl.sign.keyPair();
  return {
    publicKey: keyPair.publicKey,
    secretKey: keyPair.secretKey
  };
}

/**
 * Sign data using Ed25519
 */
export function sign(data: Uint8Array, secretKey: Uint8Array): Uint8Array {
  return nacl.sign.detached(data, secretKey);
}

/**
 * Verify an Ed25519 signature
 */
export function verify(
  data: Uint8Array,
  signature: Uint8Array,
  publicKey: Uint8Array
): boolean {
  return nacl.sign.detached.verify(data, signature, publicKey);
}

/**
 * Convert keypair to hex strings
 */
export function keyPairToHex(keyPair: Ed25519KeyPair): {
  publicKey: string;
  secretKey: string;
} {
  return {
    publicKey: Buffer.from(keyPair.publicKey).toString('hex'),
    secretKey: Buffer.from(keyPair.secretKey).toString('hex')
  };
}

/**
 * Convert hex strings to keypair
 */
export function keyPairFromHex(hex: {
  publicKey: string;
  secretKey: string;
}): Ed25519KeyPair {
  return {
    publicKey: Buffer.from(hex.publicKey, 'hex'),
    secretKey: Buffer.from(hex.secretKey, 'hex')
  };
}
