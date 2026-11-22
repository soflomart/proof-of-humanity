import { type KeyPair, type Signed, signObject, verifyObject, merkleRoot, merkleProof, verifyMerkleProof, type ProofStep } from '@web4/core';

/**
 * Append-only transparency log of Vault record ids. Stewards publish signed
 * checkpoints (tree size + root). Anyone can verify inclusion, and any
 * attempt to rewrite history produces a conflicting signed checkpoint —
 * cryptographic evidence of misbehaviour.
 */
export interface Checkpoint {
  log: string;
  size: number;
  root: string;
  timestamp: number;
}

export class TransparencyLog {
  private leaves: string[] = [];
  readonly name: string;

  constructor(name = 'web4-vault') {
    this.name = name;
  }

  append(id: string): number {
    this.leaves.push(id);
    return this.leaves.length - 1;
  }

  get size(): number {
    return this.leaves.length;
  }

  root(): string {
    return merkleRoot(this.leaves);
  }

  checkpoint(steward: KeyPair, now = Date.now()): Signed<Checkpoint> {
    return signObject(steward, { log: this.name, size: this.size, root: this.root(), timestamp: now });
  }

  prove(index: number): ProofStep[] {
    return merkleProof(this.leaves, index);
  }

  static verifyInclusion(id: string, proof: ProofStep[], cp: Signed<Checkpoint>): boolean {
    return verifyObject(cp) && verifyMerkleProof(id, proof, cp.payload.root);
  }
}
