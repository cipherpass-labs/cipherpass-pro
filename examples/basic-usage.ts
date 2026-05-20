/**
 * Basic Usage Example
 * Demonstrates how to use the CipherPass Protocol SDK
 */

import { CipherPassClient, ClaimType } from '@cipherpass/sdk';

async function main() {
  // Initialize the client
  const client = new CipherPassClient({
    network: 'testnet',
    secretKey: 'your-secret-key-here'
  });

  // Create an identity claim
  const claim = await client.createIdentityClaim({
    type: ClaimType.INSTITUTIONAL_VERIFICATION,
    issuer: 'GB7... (issuer Stellar address)',
    subject: 'GD5... (subject Stellar address)',
    attributes: {
      institution: 'Example University',
      degree: 'Computer Science',
      graduationYear: 2024,
      gpa: 3.8
    },
    expiresAt: Date.now() + 365 * 24 * 60 * 60 * 1000 // 1 year
  });

  console.log('Created claim:', claim);

  // Sign the claim
  const signedClaim = await client.signClaim(claim);
  console.log('Signed claim:', signedClaim);

  // Verify the claim
  const verification = await client.verifyClaim(signedClaim);
  console.log('Verification result:', verification);

  // Register on-chain (when contract is deployed)
  // const txHash = await client.registerSoulboundRecord(signedClaim);
  // console.log('Transaction hash:', txHash);
}

main().catch(console.error);
