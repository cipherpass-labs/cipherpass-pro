/**
 * CipherPass Protocol SDK
 * Main entry point for the CipherPass client library
 */

import { CipherPassClient } from './client';
import { IdentityClaim, SignedClaim, ClaimType } from './types';
import { Ed25519Signer } from './signer';

export {
  CipherPassClient,
  IdentityClaim,
  SignedClaim,
  ClaimType,
  Ed25519Signer
};

export default CipherPassClient;
