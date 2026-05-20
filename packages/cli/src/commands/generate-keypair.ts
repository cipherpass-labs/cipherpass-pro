/**
 * Generate Keypair Command
 */

import { generateKeyPair, keyPairToHex } from '@cipherpass/crypto';
import chalk from 'chalk';

export async function generateKeyPairCommand() {
  console.log(chalk.blue('Generating new Ed25519 keypair...'));
  
  const keyPair = generateKeyPair();
  const hexKeys = keyPairToHex(keyPair);
  
  console.log(chalk.green('\n✓ Keypair generated successfully!\n'));
  console.log(chalk.yellow('Public Key:'), chalk.cyan(hexKeys.publicKey));
  console.log(chalk.yellow('Secret Key:'), chalk.red(hexKeys.secretKey));
  console.log(chalk.red('\n⚠️  Keep your secret key secure! Never share it with anyone.\n'));
}
