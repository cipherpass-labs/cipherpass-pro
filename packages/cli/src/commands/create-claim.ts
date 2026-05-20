/**
 * Create Claim Command
 */

import { CipherPassClient, ClaimType } from '@cipherpass/sdk';
import chalk from 'chalk';

export async function createClaimCommand(options: any) {
  console.log(chalk.blue('Creating identity claim...'));
  
  try {
    const client = new CipherPassClient({
      network: 'testnet'
    });
    
    const claim = await client.createIdentityClaim({
      type: options.type as ClaimType || ClaimType.INSTITUTIONAL_VERIFICATION,
      issuer: options.issuer,
      subject: options.subject,
      attributes: JSON.parse(options.attributes || '{}')
    });
    
    console.log(chalk.green('\n✓ Claim created successfully!\n'));
    console.log(chalk.yellow('Claim ID:'), claim.id);
    console.log(chalk.yellow('Type:'), claim.type);
    console.log(chalk.yellow('Issuer:'), claim.issuer);
    console.log(chalk.yellow('Subject:'), claim.subject);
    console.log(chalk.yellow('Issued At:'), new Date(claim.issuedAt).toISOString());
    console.log(chalk.yellow('Attributes:'), JSON.stringify(claim.attributes, null, 2));
    console.log();
  } catch (error) {
    console.error(chalk.red('Error creating claim:'), error);
    process.exit(1);
  }
}
