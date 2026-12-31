# ADR-0007: Reduce PCI DSS scope with a card tokenization vault in a segmented CDE

- Status: Proposed
- Date: 2026-12-10
- Amended by: ADR-0014 (card numbers are generated, and PIN, CVV and ARQC checked, inside the CDE)
- Views: `securityCde`, `coreCardsLending`, `securityZones`

## Context
The bank issues Meeza, Visa and Mastercard cards. Any system that stores, processes or transmits a clear
PAN, and any system connected to one, is in PCI DSS scope. Without a deliberate design, Cards,
Payments, Fraud, Notifications, Reporting and Kafka would all fall in scope.

## Decision
- A **Card Tokenization Vault** service plus its own database form the only store of clear PANs. PANs are
  encrypted with HSM-held keys, and each record carries a key version so rotation is possible.
- **Format-preserving tokens** replace PANs everywhere else: the Cards Service and Cards DB, events, Fraud, Notifications and Reporting.
- **Detokenization is allowed only** for the Card Switch Adapter (scheme messages) and card production. Each request is
  authenticated by mTLS identity, authorized by policy, and logged to the SIEM.
- The vault, its database and the Card Switch Adapter run in a **segmented cardholder data environment (CDE)** with
  its own firewall rules. The HSM sits in a separate HSM zone.
- PINs, CVVs and EMV keys are handled only inside the payment HSM.

## Alternatives
- **Buy card processing (a processor):** the CDE shrinks to almost nothing in-house. This is a strong option and depends on the open build-vs-buy question.
- **Encrypt PANs in the Cards DB:** keeps Cards and everything connected to it in scope.

## Consequences
- The PCI DSS assessment covers the CDE, the HSM zone and the systems connected to them, not the whole platform.
- The vault is on the authorization path, so it needs low latency and HA, and must be sized for scheme peak TPS.
- Every team must treat tokens as the only card identifier. Enforce this with log redaction and schema checks that reject PAN patterns.
