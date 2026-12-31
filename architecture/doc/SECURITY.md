# Banking Platform: security architecture

How the platform is secured, layer by layer. Diagrams are LikeC4 views in the **Security** folder
(`./gradlew :architecture:likec4Start`); decisions are ADR-0006 (zero trust, secrets and keys),
ADR-0007 and ADR-0014 (PCI DSS scope reduction), ADR-0008 (customer authentication), ADR-0009 (Ledger tamper evidence)
ADR-0010 (cyber recovery vault) and ADR-0016 (customer lookup and STR confidentiality).

| View | Level | Shows |
|---|---|---|
| `securityEdge` | L2 | WAF, API gateway, IAM, device attestation, SIEM feed |
| `securityOperations` | L2 | Vault, HSM, PAM, SIEM, SOC, corporate directory |
| `securityCde` | L2 | PCI DSS cardholder data environment: card vault, card switch adapter, HSM |
| `securityIntegrity` | L2 | Ledger seals, database activity monitoring, cyber recovery vault |
| `recoveryCoverage` | L2 | What the cyber recovery vault backs up |
| `securityZones` | Deployment | Network trust zones: DMZ, app cluster, CDE, management, HSM, SWIFT zone, analytics zone, recovery vault |

## 1. Assumptions and regulatory baseline

- **Scope:** retail digital bank in Egypt, on-prem in two Egyptian data centres (see README assumptions).
  Corporate banking adds maker-checker on every payment, corporate user hierarchies and host-to-host
  channels; core modernization adds a long-lived trust boundary to the legacy core.
- **Regulatory baseline.** These must be confirmed with Compliance and Legal; the circular numbers are not tracked here.
  - **CBE** requirements on cybersecurity, IT risk, outsourcing, cloud and data residency. Card and digital-payment rules include strong customer authentication for e-payments.
  - **Banking Law 194/2020**: confidentiality of customer accounts and data.
  - **Personal Data Protection Law 151/2020**: confirm how it applies to CBE-supervised entities.
  - **PCI DSS v4.0.1** for card data (issuing, Meeza, Visa and Mastercard).
  - **SWIFT Customer Security Programme (CSCF)** for SWIFT connectivity.
  - **IPN (InstaPay) and EG-ACH** participant security requirements.
  - Incident reporting to CBE and the financial-sector CERT.
  - **ISO/IEC 27001** as the management framework; **NIST CSF 2.0** as the control catalogue.
- **Data classes**, from most to least restricted:
  1. Card data (PAN, PIN, CVV) and cryptographic keys
  2. Credentials and secrets
  3. Customer PII and KYC evidence (National ID, biometrics)
  4. Financial records (ledger, payments)
  5. Internal operational data
  6. Public data

## 2. Trust boundaries

```
Internet ──▶ [DMZ: WAF ▸ API Gateway] ──▶ [App cluster: Istio mTLS, default-deny] ──▶ [Data tiers]
Internet ──▶ CDN (static, hashed files only) ──origin fetch──▶ [DMZ: WAF ▸ Static Asset Origin]   (ADR-0012)
                                                   │                                   (per-service DBs)
Corporate network ──▶ Back-office (internal ingress only)
Admin network ──▶ [Management zone: PAM ▸ Vault ▸ SIEM] ──▶ recorded sessions to hosts / DBs
Card schemes ◀──▶ [CDE: Card Switch Adapter ▸ Switch DB ▸ Card Vault ▸ Vault DB] ──▶ [HSM zone]
Payment switches ◀──▶ Payment Switch Adapter (ACL) ──▶ SWIFT secure zone (CSCF) ◀──▶ SWIFT
Cyber Recovery Vault (isolated) ──pulls, one-way──▶ data tiers   (production cannot reach the vault)
Data & Analytics namespace ──▶ [Analytics zone: ClickHouse ▸ MinIO raw archive]   (pseudonymised PII, ADR-0011)
```

Every arrow crossing a boundary is authenticated, encrypted (TLS 1.2+, TLS 1.3 at the edge) and logged to the SIEM.

## 3. Threat model (top threats)

STRIDE per boundary, ranked by likelihood × impact for an Egyptian retail bank.

| # | Threat | Where | Primary controls |
|---|---|---|---|
| T1 | **Account takeover**: OTP phishing / vishing, SIM swap, credential stuffing | Mobile, web, IAM | Device binding and app attestation; in-app approval instead of SMS OTP; SIM-swap signal; new-device cooling-off with reduced limits; WAF bot defence (ADR-0008) |
| T2 | **Authorized push payment fraud and mule accounts** | Payments, InstaPay | Synchronous fraud scoring and limits (rule 6); first-payment and new-beneficiary friction; beneficiary name confirmation; mule detection on the relationship graph |
| T3 | **API abuse: broken object-level authorization (BOLA) / IDOR** | Gateway, services | `customer_id` taken from the token, never from the request; object-level checks in every service; gateway schema validation and rate limits |
| T4 | **Insider manipulation of balances or data** | Ledger, databases | Only the Ledger writes money; no UPDATE/DELETE grants on journal tables; PAM-only human access, recorded; maker-checker on manual postings; **HSM-signed hash-chain seals on the journal** (ADR-0009); **DAM** on DBA sessions; daily reconciliation |
| T5 | **Payment message tampering or spoofing** | Switch ACLs, SWIFT | Message MAC / signatures via HSM; **SWIFT secure zone** (CSCF); recon against settlement files |
| T6 | **Ransomware / destructive attack** | Whole estate | **Isolated cyber recovery vault** with immutable, pulled backups (ADR-0010); separate DR credentials; clean-room restore drills; EDR on all hosts; segmentation limits blast radius |
| T7 | **DDoS** | Edge | ISP volumetric scrubbing, WAF rate limits, autoscaling, graceful degradation of non-critical features |
| T8 | **Lateral movement after a pod compromise** | App cluster | Istio mTLS STRICT with per-service authorization policies; default-deny network policies; no shared DB credentials (rule 4 plus Vault) |
| T9 | **Supply-chain compromise** (dependency, image, CI) | SDLC | SBOM, dependency and image scanning; signed images with admission control; private registry; protected CI with reviewed pipelines |
| T9a | **Script injection through the CDN** (Magecart-style) | Web app, CDN | `index.html` served by the bank, not the CDN; Subresource Integrity on every bundle; strict CSP; CDN admin through PAM; CDN changes to the SIEM (ADR-0012) |
| T10 | **Key or secret compromise** | HSM, Vault | Keys never leave the HSM; dual control and split knowledge for key ceremonies; short-lived credentials; rotation; Vault audit log to SIEM |
| T11 | **PII leakage** (logs, events, non-prod, exfiltration) | Everywhere | Field-level encryption for National ID; no National ID or PAN in events or logs (`customer_id` and tokens only); masked synthetic data outside prod; egress proxy allow-list |
| T12 | **Event bus abuse**: rogue producer or consumer | Kafka | mTLS client auth, per-topic ACLs, schema registry validation, no secrets or PAN in payloads |

## 4. Controls by layer

### 4.1 Customer identity (ADR-0008)
- **Onboarding:** eKYC with liveness and a National ID match; sanctions and PEP screening; blind-indexed uniqueness of the National ID (ADR-0005).
- **Device binding at first login:** a device key pair is generated in the Secure Enclave or Android StrongBox, and its public key is registered in IAM. An attestation token is checked at binding and periodically.
- **Login:** possession (the bound device key) plus knowledge (PIN) or inherence (biometric unlock of the key).
  SMS OTP is used only for the initial binding and recovery, with a SIM-swap check, and never on its own to authorize a payment.
- **Payments:** step-up authentication with **transaction signing**. The bound device signs amount, beneficiary and nonce, and the signature is linked to the idempotency key (rule 2). Payments asks IAM to verify it before it reserves limits; without a valid signature the payment stops.
- **Risk-based controls:** new device or new beneficiary gets reduced limits for a cooling-off period; there are velocity limits; an anomaly forces step-up or blocks.
- **Sessions:** short-lived access tokens (5–10 min), refresh tokens bound to the device (sender-constrained, DPoP or mTLS), server-side revocation.

### 4.2 Workforce and privileged identity
- Staff identities come from the corporate directory, federated into IAM (separate realm from customers), with MFA everywhere.
- RBAC follows segregation of duties: operations, compliance, SOC and IT administration are separate roles. Maker-checker applies to manual postings, limit changes, fee or rate changes, and customer data overrides.
- **PAM is the only way into production**, for hosts, databases and Kubernetes. Access is just-in-time and approved, sessions are recorded, and there are no standing admin accounts. Break-glass accounts sit in the PAM vault with alerting.
- Joiner, mover and leaver changes are driven from HR; access is recertified quarterly.

### 4.3 Service-to-service (zero trust, ADR-0006)
- **Istio mTLS STRICT** inside the cluster. Every service has a SPIFFE identity, and AuthorizationPolicies allow only the calls that exist in the LikeC4 model.
- **Kubernetes network policies are default-deny.** Egress goes through a proxy with an allow-list (eKYC, I-Score, SMS aggregator, and so on).
- **No static secrets.** Vault issues short-lived database credentials per service and certificates for mTLS; Vault auto-unseals with the HSM.
- Kafka uses mTLS client certificates and per-topic ACLs (producer = owning service only).

### 4.4 Application and API
- **The gateway** validates tokens and audience, validates requests against the OpenAPI schema, enforces payload size limits and rate limits per customer and device, and attaches request IDs.
- **Every service** enforces object-level authorization from token claims, plus idempotency (rule 2), input validation and output encoding.
- **The back-office** is reachable only from the corporate network, through internal ingress, and is never published to the internet.
- **Mobile app:** certificate pinning, root and jailbreak detection plus attestation, obfuscation, no secrets in the binary, screenshot protection on sensitive screens.

### 4.5 Data protection
- **Encryption at rest everywhere:** storage or volume encryption, plus **field-level encryption** for National ID, mobile number and similar fields. Keys are managed by Vault and HSM.
- **Card data:** a clear PAN exists only in the Card Tokenization Vault in the CDE; everything else uses tokens (ADR-0007). Card numbers are generated, and PIN, CVV and ARQC checked, inside the CDE (ADR-0014). PINs and keys exist only in the HSM.
- **Minimization:** events and logs carry `customer_id` and tokens only; log redaction is enforced in the logging library.
- **Customer lookup (ADR-0016):** services that need a name, mobile number or National ID ask the Customer Lookup API. Each caller gets only its own fields, and every National ID read is audited.
- **STR confidentiality (ADR-0016):** `StrFiled` and `IdentityRead` go to a restricted topic that only the Audit Trail Service can read.
- **Residency:** all customer data stays in the two Egyptian data centres, and no cloud storage holds customer data until CBE rules are confirmed (CLAUDE.md).
- **Retention and deletion** per CBE record-keeping rules. The audit archive is WORM; KYC evidence has a lifecycle policy.
- **Analytics (ADR-0011):** the warehouse holds tokens and blind indexes, never PANs or clear National IDs. Analysts see pseudonymised marts through ClickHouse row and column policies; query logs go to the SIEM.
- **Non-production** never receives production PII; it uses synthetic or irreversibly masked data.

### 4.6 Keys and cryptography
- **Payment HSMs** (Thales payShield) handle PIN, CVV, EMV and MAC keys. **General-purpose HSMs** (Luna) hold the Vault root, internal CA keys, blind-index HMAC keys and PAN encryption keys.
- **Key ceremonies:** dual control and split knowledge, with documented custodians. Rotation schedules are set per key type, and re-encryption is supported by a key version on each record.
- **Algorithms:** TLS 1.3 at the edge; AES-256-GCM; ECDSA P-256 for device signing. Keep a crypto inventory so a later post-quantum migration is possible.

### 4.7 Network
- **Zones:** DMZ, application, data, CDE, HSM, management, a SWIFT secure zone, and an analytics zone (ADR-0011) reachable only from the Data & Analytics namespace and the management zone. Zone-to-zone traffic is allowed only through firewall rules derived from the model.
- **The WAF is the only internet-facing component.** Anti-DDoS scrubbing sits at the ISP.
- **Admin access** comes only from the admin network, through PAM. There is no direct SSH or database access from user LANs.

### 4.8 Platform and secure SDLC
- **Hardening:** CIS benchmarks for OS, Kubernetes and PostgreSQL; pod security restricted; read-only root filesystems; no privileged pods.
- **Pipeline:** threat modelling per significant feature (update this file); SAST, SCA, secrets scanning and IaC scanning in CI; DAST in staging.
- **Images:** signed (cosign), with an SBOM; admission control rejects unsigned or vulnerable images.
- **Testing:** independent penetration test before go-live and yearly, plus after major changes (mobile, API, infrastructure, social engineering). Consider a bug bounty after go-live.

### 4.9 Detection and response
- **SIEM** receives WAF, IAM, PAM, Vault, Kubernetes audit, OS, database audit, business audit and fraud alerts.
- **SOC** runs 24x7 (in-house or managed, but the data stays in Egypt), with use cases mapped to T1–T12.
- **Playbooks** cover account takeover, mule cash-out, insider posting, ransomware, DDoS, key compromise and data leakage. Each has regulatory notification steps (CBE, financial-sector CERT) and timelines agreed with Compliance.
- **Fraud and security share signals:** device, IP and behavioural signals flow both ways between SIEM and Fraud & AML.

### 4.10 Resilience and third parties
- **Backups:** the recovery vault holds Vault, PAM, IAM, Ledger, Customer, Accounts, Payments, Cards, Card Vault, Lending and the audit archive (ADR-0010). Immutable copies plus an offline copy, with a separate backup administrator domain and quarterly restore tests. DR uses separate credentials from primary.
- **Third parties** (eKYC, SMS aggregator, card processor if bought, SOC provider): security due diligence, data processing agreements, residency guarantees, right to audit, and evidence of penetration tests.

## 5. Security rules (proposed additions to CLAUDE.md)

- **S1.** Only the WAF is internet-facing; the back-office is never internet-exposed.
- **S2.** Every call between services is mTLS-authenticated and allowed by an explicit policy; anything not in the model is denied.
- **S3.** No static secrets: credentials and certificates are short-lived and issued by Vault; keys stay in the HSM.
- **S4.** A clear PAN exists only in the Card Tokenization Vault (CDE). Events, logs and other databases hold tokens and `customer_id`, never a PAN or National ID.
- **S5.** A payment requires step-up authentication on the bound device (transaction signing). SMS OTP alone never authorizes a payment.
- **S6.** Humans reach production only through PAM, with recorded, approved sessions. No standing admin access.
- **S7.** Every security-relevant event reaches the SIEM. Audit records are immutable (WORM).
- **S8.** The Ledger journal is sealed in HSM-signed hash-chain blocks and verified daily; a mismatch is a P1 incident (ADR-0009).
- **S9.** Backups are pulled into an isolated vault that production identities cannot reach, change or delete (ADR-0010).
- **S10.** SWIFT is reached only through the SWIFT secure zone; no other component talks to SWIFTNet.

## 6. Raising the bar: hardening beyond the baseline

Sections 2–5 are the baseline a CBE-regulated retail bank needs before go-live. The measures below raise it further,
ordered by risk reduction per unit of effort. **Model** means the change is drawn in LikeC4; **Roadmap** means it changes
process, configuration or code, not the architecture.

### 6.1 Added to the model (second wave)

| # | Measure | Closes | Where |
|---|---|---|---|
| H1 | **Ledger tamper evidence.** HSM-signed hash-chain seals on the journal, archived to WORM, verified daily | Silent insider or DBA edits to postings (T4) | ADR-0009, `securityIntegrity`, `ledgerSupportComponents` |
| H2 | **Cyber recovery vault.** Isolated, pull-only, immutable backups with clean-room restore drills | Ransomware that also destroys backups and DR (T6) | ADR-0010, `securityIntegrity`, `securityZones` |
| H3 | **SWIFT secure zone.** SWIFT Alliance on dedicated hosts behind the Payment Switch Adapter | Bangladesh-Bank-style SWIFT fraud (T5); CSCF mandatory controls | `integrations`, `securityZones` |
| H4 | **Database activity monitoring.** Independent record of every query on Ledger, card vault and customer databases | Privileged misuse and bulk PII exfiltration (T4, T11) | `securityIntegrity` |

### 6.2 Roadmap (no architecture change)

| # | Measure | Impact | Effort |
|---|---|---|---|
| H5 | **Customer self-protection.** Every debit notified in real time; in-app *freeze cards / block transfers* switch, also through the IVR; customer-set limits; trusted-device list with remote removal; scam warning and short delay on the first transfer to a new beneficiary above a threshold; payee name shown before InstaPay confirmation | High: APP fraud and ATO are the largest loss drivers (T1, T2) | Medium |
| H6 | **Behavioural and device risk signals.** Mobile risk SDK (typing, touch, remote-access tools, call in progress, emulator) feeding fraud scoring; mule detection on the relationship graph, which makes Neo4j a requirement, not optional | High (T1, T2) | Medium |
| H7 | **Service-side token validation.** Every service validates the JWT, not just the gateway. Token exchange (RFC 8693) narrows scope per downstream call. FAPI 2.0 profile for customer APIs (also prepares for open banking) | High against BOLA and gateway bypass (T3, T8) | Medium |
| H8 | **Tokenize National ID like PAN.** Extend the tokenization vault to the National ID and other high-risk PII, so only the vault and eKYC see clear values | Medium-high (T11), and a smaller breach surface | Medium |
| H9 | **Policy as code from the model.** Istio AuthorizationPolicies and firewall rules generated from LikeC4 relationships; CI fails if deployed policies differ from the model; GitOps (no `kubectl` in production); Kyverno/OPA admission | High: keeps zero trust from drifting (T8) | Medium |
| H10 | **Four-eyes on money code.** Two approvers for Ledger, Payments and Limits code and configuration; SLSA level 3 builds with provenance; reproducible builds for the mobile app | High against insider and supply chain (T4, T9) | Low-medium |
| H11 | **Egress control and DLP.** All outbound traffic through an egress gateway with allow-list and TLS inspection; DNS filtering; DLP on email and endpoints for staff | Medium (T11, command-and-control) | Medium |
| H12 | **Detection engineering.** UEBA on staff and service accounts; honeytokens (canary customer records, fake credentials in vaults and databases) that alert on any use; threat intelligence from EG-FinCERT; quarterly purple-team exercises | High: shortens dwell time | Medium |
| H13 | **Mobile app shielding.** Runtime application self-protection (anti-hooking, anti-debug, overlay and accessibility-abuse detection), server-side checks of attestation verdicts | Medium-high: Android banking trojans (T1) | Low with a vendor SDK |
| H14 | **Threat-led red teaming.** Yearly adversary emulation of financially motivated groups (SWIFT, card cash-out, insider), beyond a penetration test | High: validates the whole chain | Medium |
| H15 | **Crypto agility and post-quantum readiness.** Crypto inventory, algorithm configuration not hard-coded, hybrid TLS once the HSMs and libraries support it | Low today, high for long-lived signatures and records | Low (inventory) |

### 6.3 Measuring it

Track these monthly and report them to the risk committee:
- Mean time to detect and to respond to security incidents.
- Account takeover rate, and fraud losses in basis points of payment volume.
- Share of service-to-service calls covered by a model-derived policy.
- Critical-vulnerability patch time against the service level agreed for it.
- Ledger seal verification results, and restore-drill success and duration.
- Privileged sessions without an approved ticket (target: 0).

## 7. Roadmap (priority order)

1. **Before the first pilot customer:** S1–S9 in place, plus WAF, IAM device binding, Vault, PAM, SIEM with core use cases, DAM, cyber recovery vault, H5 (customer self-protection), and a penetration test.
2. **Before card issuing:** CDE segmentation, Card Tokenization Vault, payment HSM key ceremonies, PCI DSS assessment.
3. **Before SWIFT go-live:** SWIFT secure zone (S10) and CSCF attestation.
4. **First year after launch:** H6–H14, in the order of the table in §6.2.
5. **Continuous:** threat model updates per feature, red-team exercise yearly, access recertification, key rotation, restore drills.

## 8. Open questions

- In-house or managed SOC, and does a managed provider meet CBE residency and outsourcing rules?
- Card processing built or bought? (Bought shrinks the CDE further: tokens only in-house.)
- Can Egyptian mobile operators provide SIM-swap signals, and through which provider?
- How does Law 151/2020 apply to CBE-supervised entities? (Legal)
- Is cloud use permitted for non-customer workloads (CI, SOC tooling) under current CBE rules?
