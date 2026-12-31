# ADR-0009: Make the Ledger tamper-evident with HSM-signed hash-chain seals

- Status: Proposed
- Date: 2026-12-10
- Views: `securityIntegrity`, `ledgerSupportComponents`

## Context
Rule 1 says only the Ledger changes money, and the journal is append-only. That is enforced by the application and by
database grants, but a DBA, a stolen privileged credential or a compromised backup restore can still edit rows
directly in PostgreSQL. Today nothing would *prove* that a posting was altered after the fact. For a bank, the
ability to demonstrate ledger integrity to auditors and the CBE is as important as preventing the change.

## Decision
- An **Integrity Sealer** component in the Ledger reads committed journal entries in commit-sequence order and computes
  `hash(entry) = SHA-256(canonical entry || hash(previous entry))`.
- Every block (for example every 10 seconds or 10,000 entries, whichever comes first) gets a **seal**: block number,
  last entry hash, entry count, and a signature with a non-exportable key in the HSM.
- Seals are stored in the Ledger database **and** published as `LedgerBlockSealed` events. The Audit Trail service
  archives them to WORM storage, which the Ledger's operators cannot modify.
- The sealer **re-verifies the whole chain daily** against the WORM seals, and verifies the affected range after any
  restore. A mismatch is a critical SIEM alert and a P1 incident.
- The sealer runs **after commit, off the posting path**. The database role it uses can read journal tables but not write them.

## Alternatives
- **Hash inside the posting transaction:** detects tampering from the first second, but a single chain serializes
  every posting and caps throughput. Per-account chains avoid that, but make verification and proofs complex.
- **Immutable ledger database** (e.g. Amazon QLDB, now discontinued; immudb): integrity built in, but it means a new engine on the money path. Rejected by the PostgreSQL default in CLAUDE.md.
- **Rely on DAM and grants only:** this detects the *act* of changing data, but cannot prove the data is unchanged months later.

## Consequences
- There is a window of seconds between commit and seal in which a change would go undetected. DAM covers that window.
- Corrections stay reversing entries. Sealing makes that rule auditable.
- The canonical entry encoding is a versioned contract, because changing it breaks verification of old blocks.
- The signing key needs a rotation plan. Old seals stay verifiable with archived public keys.
