# ADR-0010: Isolated cyber recovery vault for immutable backups

- Status: Proposed
- Date: 2026-12-10
- Amended: 2026-12-31 (what is backed up, see the end)
- Views: `securityIntegrity`, `securityZones`, `recoveryCoverage`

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

## Amendment, 2026-12-31: what is backed up

The model covered only the Ledger, the Customer shards and the audit archive. That is not enough to rebuild the bank, and it
left out the identity systems this ADR says to restore first.

| Order | Backed up | Why |
|---|---|---|
| 1 | Secrets manager (Vault), PAM, IAM database | Nothing else can be trusted or reached until these are clean |
| 2 | Ledger, Customer shards and Customer Directory | Money, and who owns it. The shards cannot be used without the directory |
| 3 | Accounts, Payments, Cards, Card Vault, Lending | Account state, payments in progress, cards and loans |
| 4 | Audit archive | Evidence, and the seals that prove the restored Ledger is intact (ADR-0009) |

- The Card Vault backup contains encrypted PANs, so that part of the recovery vault is **in PCI DSS scope** and has its own segment.
- HSM keys are not in these backups. They need their own recovery procedure (key ceremony, vendor backup HSM). Without them the
  Card Vault and Vault backups cannot be opened.
- **Still open:** Product, Limits, Fraud cases, GL, Workflow and documents. Decide with the business which of these need this level of protection.
