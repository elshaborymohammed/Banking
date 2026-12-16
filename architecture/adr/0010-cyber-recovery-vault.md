# ADR-0010: Isolated cyber recovery vault for immutable backups

- Status: Proposed
- Date: 2026-12-10
- Views: `securityIntegrity`, `securityZones`

## Context
The DR site protects against losing a data centre, but not against ransomware or a destructive insider. Replication
copies encryption and deletion to DR within seconds, and both sites share administrators and tooling. Attackers
in banks target backups first. Recovery from a destructive attack therefore needs a copy that the compromised
production identities cannot reach, delete or encrypt.

## Decision
- A **Cyber Recovery Vault** runs on a separate, isolated network in Egypt. It has its own administrators, credentials
  and MFA, none of them shared with production or the corporate directory.
- The **vault pulls** backups through a time-windowed, one-way firewall rule. Production has no route or credentials to the vault.
- Copies are **encrypted and immutable** (object lock, compliance mode) for the retention period. Even vault admins cannot shorten it.
- Copies are scanned and their integrity checked before they can be restored. Ledger restores are verified against the WORM seals (ADR-0009).
- Restores into an isolated clean-room environment are **tested quarterly**, including a full Ledger restore and its reconciliation.

## Alternatives
- **Immutable snapshots on the production storage array:** cheaper, but they share the array's admin plane with production.
- **Offline tape only:** strong isolation, but restore times are too slow for core banking RTO.

## Consequences
- Extra infrastructure and a separate admin team, or a managed service that keeps data in Egypt.
- Recovery point for a destructive attack = last vault copy (for example, daily for full backups plus frequent incrementals). Agree this with the business.
- Recovery playbooks must cover rebuilding identity (IAM, Vault, PAM) from the vault first, because those may be compromised too.
