#!/usr/bin/env node

/**
 * CipherPass CLI
 * Command-line interface for CipherPass Protocol
 */

import { Command } from 'commander';
import { generateKeyPairCommand } from './commands/generate-keypair';
import { createClaimCommand } from './commands/create-claim';
import { verifyClaimCommand } from './commands/verify-claim';
import { deployContractCommand } from './commands/deploy-contract';

const program = new Command();

program
  .name('cipherpass')
  .description('CipherPass Protocol CLI - Self-sovereign identity on Stellar Soroban')
  .version('0.1.0');

program
  .command('generate-keypair')
  .description('Generate a new Ed25519 keypair')
  .action(generateKeyPairCommand);

program
  .command('create-claim')
  .description('Create a new identity claim')
  .option('-t, --type <type>', 'Claim type (institutional-verification, identity-verification, etc.)')
  .option('-i, --issuer <address>', 'Issuer Stellar address')
  .option('-s, --subject <address>', 'Subject Stellar address')
  .option('-a, --attributes <json>', 'Claim attributes as JSON')
  .action(createClaimCommand);

program
  .command('verify-claim')
  .description('Verify a signed identity claim')
  .option('-f, --file <path>', 'Path to signed claim file')
  .action(verifyClaimCommand);

program
  .command('deploy-contract')
  .description('Deploy the CipherPass identity contract to Soroban')
  .option('-n, --network <network>', 'Network (mainnet, testnet, local)', 'testnet')
  .option('-s, --secret <key>', 'Deployer secret key')
  .action(deployContractCommand);

program.parse();
