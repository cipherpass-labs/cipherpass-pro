/**
 * Merkle Tree implementation for efficient proof generation
 */

import { hashData, deterministicHash } from './utils';

export class MerkleTree {
  private leaves: Buffer[];
  private tree: Buffer[];

  constructor(leaves: Buffer[]) {
    this.leaves = leaves;
    this.tree = this.buildTree(leaves);
  }

  private buildTree(leaves: Buffer[]): Buffer[] {
    if (leaves.length === 0) {
      return [];
    }

    let tree: Buffer[] = [...leaves];
    let level = 0;

    while (tree.length > 1) {
      const nextLevel: Buffer[] = [];

      for (let i = 0; i < tree.length; i += 2) {
        const left = tree[i];
        const right = i + 1 < tree.length ? tree[i + 1] : left;
        nextLevel.push(deterministicHash(left, right));
      }

      tree = nextLevel;
      level++;
    }

    return tree;
  }

  getRoot(): Buffer {
    return this.tree.length > 0 ? this.tree[0] : Buffer.alloc(0);
  }

  getProof(index: number): MerkleProof {
    const proof: Buffer[] = [];
    let tree = [...this.leaves];
    let currentIndex = index;

    while (tree.length > 1) {
      const isRight = currentIndex % 2 === 1;
      const siblingIndex = isRight ? currentIndex - 1 : currentIndex + 1;
      
      if (siblingIndex < tree.length) {
        proof.push(tree[siblingIndex]);
      }

      currentIndex = Math.floor(currentIndex / 2);
      tree = this.buildTree(tree);
    }

    return {
      proof,
      index,
      root: this.getRoot()
    };
  }
}

export interface MerkleProof {
  proof: Buffer[];
  index: number;
  root: Buffer;
}

export function verifyMerkleProof(
  leaf: Buffer,
  proof: MerkleProof
): boolean {
  let hash = leaf;
  let index = proof.index;

  for (const sibling of proof.proof) {
    const isRight = index % 2 === 1;
    hash = deterministicHash(isRight ? sibling : hash, isRight ? hash : sibling);
    index = Math.floor(index / 2);
  }

  return hash.equals(proof.root);
}
