/**
 * Verify Claim Command
 */

import { CipherPassClient } from '@cipherpass/sdk';
import * as fs from 'fs';
import chalk from 'chalk';

export async function verifyClaimCommand(options: any) {
  console.log(chalk.blue('Verifying identity claim...'));
  
  try {
    const claimData = fs.readFileSync(options.file, 'utf-8');
    const signedClaim = JSON.parse(claimData);
    
    const client = new CipherPassClient({
      network: 'testnet'
    });
    
    const result = await client.verifyClaim(signedClaim);
    
    if (result.isValid) {
      console.log(chalk.green('\n✓ Claim is valid!\n'));
      console.log(chalk.yellow('Claim ID:'), result.claim?.id);
      console.log(chalk.yellow('Type:'), result.claim?.type);
      console.log(chalk.yellow('Issuer:'), result.claim?.issuer);
      console.log(chalk.yellow('Subject:'), result.claim?.subject);
      console.log();
    } else {
      console.log(chalk.red('\n✗ Claim verification failed!\n'));
      console.log(chalk.yellow('Error:'), result.error);
      console.log();
      process.exit(1);
    }
  } catch (error) {
    console.error(chalk.red('Error verifying claim:'), error);
    process.exit(1);
  }
}
