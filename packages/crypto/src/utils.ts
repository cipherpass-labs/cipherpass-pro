/**
 * Cryptographic utility functions
 */

import * as crypto from 'crypto';

/**
 * Hash data using SHA-256
 */
export function hashData(data: string | Buffer): Buffer {
  return crypto.createHash('sha256').update(data).digest();
}

/**
 * Generate a cryptographically secure random nonce
 */
export function generateNonce(length: number = 32): string {
  return crypto.randomBytes(length).toString('hex');
}

/**
 * Create a deterministic hash from multiple inputs
 */
export function deterministicHash(...inputs: (string | Buffer)[]): Buffer {
  const hash = crypto.createHash('sha256');
  for (const input of inputs) {
    hash.update(input);
  }
  return hash.digest();
}

/**
 * Encode data to base64
 */
export function toBase64(data: Buffer | string): string {
  return Buffer.from(data).toString('base64');
}

/**
 * Decode data from base64
 */
export function fromBase64(data: string): Buffer {
  return Buffer.from(data, 'base64');
}
