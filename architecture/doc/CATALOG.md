# LikeC4 model catalogue

> Generated from the LikeC4 model in this folder by `./gradlew likec4Catalog`. Do not edit by hand:
> change the `.c4` files and regenerate.

| Item | Count |
| --- | --- |
| People | 5 |
| External systems | 17 |
| Domains (bounded contexts) | 6 |
| Containers (incl. data stores) | 71 |
| Components | 152 |
| Relationships | 368 |
| Views | 61 |

## Views

| View ID | Level | Folder | Title | Nodes | Edges | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `index` | L1 | (top level) | L1 · System Context: Banking Platform | 14 | 14 | views/context.c4 |
| `channels` | L2 | L2 · Containers | Channels & Edge | 15 | 19 | views/containers/channels.c4 |
| `backofficeAccess` | L2 | L2 · Containers | Channels: Back-office access | 16 | 11 | views/containers/channels.c4 |
| `edgeDelivery` | L2 | L2 · Containers | Channels: Static content delivery (CDN) | 10 | 10 | views/containers/channels.c4 |
| `coreOnboarding` | L2 | L2 · Containers | Core: Customer & KYC, Product catalog, Accounts | 16 | 14 | views/containers/core.c4 |
| `coreMoney` | L2 | L2 · Containers | Core: Payments & Ledger (money path) | 14 | 14 | views/containers/core.c4 |
| `coreCardsLending` | L2 | L2 · Containers | Core: Cards & Lending | 14 | 13 | views/containers/core.c4 |
| `dataIngestion` | L2 | L2 · Containers | Data & Analytics: Ingestion & storage | 14 | 12 | views/containers/data.c4 |
| `dataServing` | L2 | L2 · Containers | Data & Analytics: Serving | 14 | 8 | views/containers/data.c4 |
| `domainMap` | L2 | L2 · Containers | Domain map: bounded contexts of the Banking Platform | 10 | 26 | views/containers/overview.c4 |
| `allServices` | L2 | L2 · Containers | All services by domain | 41 | 61 | views/containers/overview.c4 |
| `fullSystem` | L2 | L2 · Containers | Full system: all containers of the Banking Platform | 90 | 156 | views/containers/overview.c4 |
| `platform` | L2 | L2 · Containers | Platform & integration | 13 | 6 | views/containers/platform.c4 |
| `integrations` | L2 | L2 · Containers | External integrations behind anti-corruption layers | 17 | 12 | views/containers/platform.c4 |
| `riskRealtime` | L2 | L2 · Containers | Risk: Fraud, AML & Limits | 17 | 19 | views/containers/risk.c4 |
| `riskOversight` | L2 | L2 · Containers | Risk: Audit trail & Regulatory reporting | 15 | 9 | views/containers/risk.c4 |
| `supportingOps` | L2 | L2 · Containers | Supporting: Reconciliation, End-of-day & GL | 15 | 12 | views/containers/supporting.c4 |
| `supportingEngagement` | L2 | L2 · Containers | Supporting: Notifications, Documents & Workflow | 17 | 16 | views/containers/supporting.c4 |
| `ledgerComponents` | L3 | L3 · Components / Core | Ledger Service: posting path | 11 | 13 | views/components/core.c4 |
| `ledgerSupportComponents` | L3 | L3 · Components / Core | Ledger Service: queries, roll-up, sealing and events | 12 | 11 | views/components/core.c4 |
| `paymentsComponents` | L3 | L3 · Components / Core | Payments Service: acceptance and checks | 12 | 11 | views/components/core.c4 |
| `paymentsExecutionComponents` | L3 | L3 · Components / Core | Payments Service: execution and settlement | 9 | 8 | views/components/core.c4 |
| `customerComponents` | L3 | L3 · Components / Core | Customer & KYC Service: onboarding | 15 | 16 | views/components/core.c4 |
| `customerDataComponents` | L3 | L3 · Components / Core | Customer & KYC Service: data access, lookups and sharding | 13 | 12 | views/components/core.c4 |
| `productComponents` | L3 | L3 · Components / Core | Product Catalog Service | 12 | 10 | views/components/core.c4 |
| `accountsComponents` | L3 | L3 · Components / Core | Accounts Service: queries and validation | 13 | 11 | views/components/core.c4 |
| `accountsLifecycleComponents` | L3 | L3 · Components / Core | Accounts Service: opening and lifecycle | 10 | 9 | views/components/core.c4 |
| `cardsComponents` | L3 | L3 · Components / Core | Cards Service: authorization and clearing | 13 | 14 | views/components/core.c4 |
| `cardsIssuingComponents` | L3 | L3 · Components / Core | Cards Service: issuing and events | 8 | 6 | views/components/core.c4 |
| `cardVaultComponents` | L3 | L3 · Components / Core | Card Tokenization Vault | 14 | 15 | views/components/core.c4 |
| `lendingComponents` | L3 | L3 · Components / Core | Lending Service: origination | 15 | 15 | views/components/core.c4 |
| `lendingServicingComponents` | L3 | L3 · Components / Core | Lending Service: servicing | 11 | 12 | views/components/core.c4 |
| `ingestComponents` | L3 | L3 · Components / Data & Analytics | Warehouse Ingestion Service | 9 | 7 | views/components/data.c4 |
| `transformComponents` | L3 | L3 · Components / Data & Analytics | Transformation & Orchestration | 9 | 9 | views/components/data.c4 |
| `paymentSwitchComponents` | L3 | L3 · Components / Platform | Payment Switch Adapter (ACL) | 14 | 18 | views/components/platform.c4 |
| `cardSwitchComponents` | L3 | L3 · Components / Platform | Card Switch Adapter (ACL) | 13 | 14 | views/components/platform.c4 |
| `legacyCoreComponents` | L3 | L3 · Components / Platform | Legacy Core Adapter (ACL) | 6 | 4 | views/components/platform.c4 |
| `fraudComponents` | L3 | L3 · Components / Risk | Fraud & AML Service: real-time decisions | 10 | 9 | views/components/risk.c4 |
| `fraudAmlComponents` | L3 | L3 · Components / Risk | Fraud & AML Service: monitoring, cases and STR filing | 14 | 14 | views/components/risk.c4 |
| `limitsComponents` | L3 | L3 · Components / Risk | Limits Engine | 13 | 13 | views/components/risk.c4 |
| `auditComponents` | L3 | L3 · Components / Risk | Audit Trail Service | 13 | 12 | views/components/risk.c4 |
| `regReportingComponents` | L3 | L3 · Components / Risk | Regulatory Reporting Service | 15 | 16 | views/components/risk.c4 |
| `notificationComponents` | L3 | L3 · Components / Supporting | Notification Service | 11 | 11 | views/components/supporting.c4 |
| `documentComponents` | L3 | L3 · Components / Supporting | Document Service | 12 | 12 | views/components/supporting.c4 |
| `workflowComponents` | L3 | L3 · Components / Supporting | Workflow Service | 12 | 14 | views/components/supporting.c4 |
| `reconComponents` | L3 | L3 · Components / Supporting | Reconciliation Service | 11 | 12 | views/components/supporting.c4 |
| `eodComponents` | L3 | L3 · Components / Supporting | End-of-Day Batch | 13 | 13 | views/components/supporting.c4 |
| `glComponents` | L3 | L3 · Components / Supporting | General Ledger Service | 9 | 10 | views/components/supporting.c4 |
| `instapayTransfer` | Dynamic | Dynamic | Outbound InstaPay transfer (container level) | 15 | 18 | views/dynamic.c4 |
| `cardAuthorization` | Dynamic | Dynamic | Card authorization (container level) | 9 | 11 | views/dynamic.c4 |
| `endOfDay` | Dynamic | Dynamic | End of day: closing business date D (container level) | 9 | 12 | views/dynamic.c4 |
| `customerOnboarding` | Dynamic | Dynamic | Customer onboarding across shards (component level) | 13 | 13 | views/dynamic.c4 |
| `production` | Deployment | Deployment | Production with DR (money path) | 36 | 52 | views/deployment.c4 |
| `customerShards` | Deployment | Deployment | Customer Database shards (primary site) | 13 | 5 | views/deployment.c4 |
| `analyticsTier` | Deployment | Deployment | Analytics tier with DR (ADR-0011) | 14 | 10 | views/deployment.c4 |
| `securityZones` | Deployment | Deployment | Network trust zones (primary site) | 28 | 36 | views/deployment.c4 |
| `securityEdge` | Element | Security | Edge & customer authentication | 16 | 20 | views/security.c4 |
| `securityOperations` | Element | Security | Secrets, privileged access & security monitoring | 14 | 12 | views/security.c4 |
| `securityCde` | Element | Security | PCI DSS cardholder data environment | 12 | 10 | views/security.c4 |
| `securityIntegrity` | Element | Security | Data integrity & cyber recovery | 14 | 13 | views/security.c4 |
| `recoveryCoverage` | Element | Security | Cyber recovery vault: what is backed up | 17 | 12 | views/security.c4 |

## People

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Retail Customer** | Person |  | Opens accounts, onboards via eKYC, pays, transfers and manages cards and loans. |  | `customer` |
| **Bank Operations Staff** | Person (bank staff) | bank staff | Back-office, KYC reviewers, card and lending operations, reconciliation. |  | `opsStaff` |
| **Compliance & Risk Officer** | Person (bank staff) | bank staff | Handles AML alerts, fraud cases, audit queries and CBE reporting sign-off. |  | `complianceOfficer` |
| **Finance & Risk Analyst** | Person (bank staff) | bank staff | Finance, risk and management reporting: dashboards and ad-hoc analysis on pseudonymised marts. |  | `analyst` |
| **Security Operations (SOC) Analyst** | Person (bank staff) | bank staff | 24x7 monitoring, triage and incident response. Separate from operations and compliance (segregation of duties). |  | `socAnalyst` |

## External systems

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Central Bank of Egypt (CBE)** | External Software System | external | Regulator. Receives prudential and statistical reports. Suspicious transaction reports go to the AML unit (EMLCU). | #regulatory | `cbe` |
| **Egyptian Payment Infrastructure** | External Software System | external | Domestic and cross-border payment switches. | #money | `paymentNetworks` |
| **↳ CBE RTGS** | External Software System | external | Real-time gross settlement for high-value payments and settlement positions. |  | `paymentNetworks.rtgs` |
| **↳ EG-ACH** | External Software System | external | Automated Clearing House for batch credits and debits (salaries, bills). |  | `paymentNetworks.ach` |
| **↳ IPN / InstaPay** | External Software System | external, ISO 20022 | Instant Payment Network for real-time retail transfers. |  | `paymentNetworks.instapay` |
| **↳ SWIFT** | External Software System | external, MT/MX | Cross-border payments. |  | `paymentNetworks.swift` |
| **Card Schemes & Switch** | External Software System | external, ISO 8583 | Card authorization and clearing. | #money | `cardSchemes` |
| **↳ Meeza / EBC Switch** | External Software System | external, ISO 8583 | National card scheme operated by Egyptian Banks Company. |  | `cardSchemes.meeza` |
| **↳ Visa / Mastercard** | External Software System | external, ISO 8583 | International card schemes. |  | `cardSchemes.intlSchemes` |
| **Card Personalisation Bureau** | External Software System | external, PCI-certified | Produces physical cards: prints them, encodes the chip and posts them to customers. | #pci | `cardBureau` |
| **I-Score** | External Software System | external | Egyptian credit bureau. Credit reports and monthly data submission. |  | `iscore` |
| **eKYC & National ID Verification** | External Software System | external | ID document OCR, liveness and Civil Registry / National ID match. | #pii | `ekycProvider` |
| **SMS & Push Providers** | External Software System | external | Local SMS aggregator (OTP, alerts), FCM / APNs push, email relay. |  | `messaging` |
| **Content Delivery Network (CDN)** | External Software System | external, e.g. Akamai / Cloudflare, or an Egyptian ISP CDN | Caches and serves static, public, content-hashed assets (JS / CSS bundles, fonts, images) close to customers. Never carries API calls, logins or customer data (ADR-0012). |  | `cdn` |
| **Legacy Core Banking** | External Software System | external, legacy | Existing core (if any). Source of migrated accounts and balances during coexistence. |  | `legacyCore` |
| **Corporate Directory** | External Software System | external, Active Directory | Workforce identities, joiner-mover-leaver process, group membership for staff RBAC. | #security | `corporateDirectory` |
| **Device Attestation Services** | External Software System | external, Google Play Integrity / Apple App Attest | Proves the request comes from the genuine, unmodified banking app on a non-rooted device. | #security | `deviceAttestation` |

## Banking Platform

Retail digital bank: onboarding, accounts, double-entry ledger, payments, cards, lending, risk and compliance, analytics.

| Domain | Description | Containers | ID |
| --- | --- | --- | --- |
| **Channels & Edge** | Customer and staff channels, API gateway, identity and access. | 9 | `bank.channels` |
| **Core Banking** | Customer & KYC, Accounts, Ledger, Payments, Cards, Lending, Product catalog. | 19 | `bank.core` |
| **Risk & Compliance** | Fraud & AML, limits engine, audit trail, regulatory reporting. | 11 | `bank.risk` |
| **Supporting Services** | Notifications, documents, workflow, reconciliation, end-of-day batch, GL. | 12 | `bank.supporting` |
| **Platform** | Kafka event bus, anti-corruption layers, HSM, observability. | 14 | `bank.platform` |
| **Data & Analytics** | Event-fed analytics warehouse, raw event archive, transformations, BI and MIS (ADR-0011). | 6 | `bank.data` |

### Containers: Channels & Edge

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **API Gateway** | Container: service | Kong Gateway | Single entry point. TLS termination, token validation, rate limiting, request IDs, WAF in front. |  | `bank.channels.apiGateway` |
| **Back-office Portal** | Container: web application | TypeScript / Angular SPA | Staff portal: KYC review, case management, maker-checker approvals, recon breaks. |  | `bank.channels.backofficePortal` |
| **IAM Database** | Container: database | PostgreSQL | Identities, credentials, device registrations (public key, push token), OAuth consents, event outbox. | #pii | `bank.channels.iamDb` |
| **Identity & Access Management** | Container: service | Keycloak (OIDC / OAuth 2.1) | Customer and staff identities, MFA / OTP, device binding, payment signature checks, sessions, RBAC for staff. | #pii | `bank.channels.iam` |
| **Internet Banking Web App** | Container: web application | TypeScript / Angular SPA | Retail internet banking in Arabic (RTL) and English. |  | `bank.channels.webApp` |
| **Mobile Banking App** | Container: mobile application | Kotlin (Android) / Swift (iOS) | Retail customer app: onboarding, accounts, transfers, cards, loans. Device binding and certificate pinning. |  | `bank.channels.mobileApp` |
| **Session Cache** | Container: cache (never source of truth) | Redis | Sessions and OTP counters. Cache only; never the source of truth. |  | `bank.channels.iamCache` |
| **Static Asset Origin** | Container: object storage | NGINX + S3-compatible object storage (on-prem, Egypt) | Versioned web app releases. Serves index.html (with Subresource Integrity hashes) directly, and is the CDN origin for immutable, content-hashed assets. Reachable only through the WAF (ADR-0012). |  | `bank.channels.staticOrigin` |
| **WAF & Anti-DDoS** | Container: service | WAF appliance (e.g. F5 Advanced WAF) + ISP volumetric scrubbing | Only internet entry point. TLS termination, OWASP / API attack rules, bot and credential-stuffing defence, geo and rate limits. | #security | `bank.channels.waf` |

### Containers: Core Banking

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Accounts Database** | Container: database | PostgreSQL | Account state, holds, outbox and idempotency tables. |  | `bank.core.accountsDb` |
| **Accounts Service** | Container: service | Java 21 / Spring Boot | Account lifecycle (open, freeze, dormant, close), holds, mandates. Holds no balances of record. |  | `bank.core.accountsSvc` |
| **Card Limit Cache** | Container: cache (never source of truth) | Redis | Low-latency open-to-buy and card status cache, rebuilt from the database. |  | `bank.core.cardsCache` |
| **Card Tokenization Vault** | Container: service | Java 21 / Spring Boot, in the PCI DSS cardholder data environment | Generates card numbers and is their only store. Issues format-preserving tokens; detokenizes only for the card switch adapter and card production (ADR-0007, ADR-0014). | #security #pci | `bank.core.cardVault` |
| **Card Vault Database** | Container: database | PostgreSQL, PAN encrypted with HSM-held keys | Token <-> encrypted PAN mapping, PIN verification values, key version per record for re-encryption. | #security #pci | `bank.core.cardVaultDb` |
| **Cards Database** | Container: database | PostgreSQL | Card records (tokenized PAN), authorizations, clearing, outbox, idempotency. | #money | `bank.core.cardsDb` |
| **Cards Service** | Container: service | Java 21 / Spring Boot | Card issuing and lifecycle, authorization decisions, clearing and chargebacks (Meeza, Visa, Mastercard). | #money | `bank.core.cardsSvc` |
| **Customer & KYC Service** | Container: service | Java 21 / Spring Boot | Customer master, onboarding, eKYC orchestration, risk rating, KYC refresh. | #pii | `bank.core.customerSvc` |
| **Customer Database (sharded)** | Container: database | PostgreSQL, hash-sharded on customer_id: 256 buckets over 4 Patroni clusters | Customer records, KYC cases, risk rating, consents, outbox and idempotency tables. Every row carries customer_id; one customer lives on exactly one shard. See ADR-0005. | #pii | `bank.core.customerDb` |
| **Customer Directory Database** | Container: database | PostgreSQL (single HA cluster, not sharded) | Shard map (bucket -> cluster) and global blind indexes: HMAC(National ID), HMAC(mobile) -> customer_id, bucket. Enforces uniqueness across shards. | #pii | `bank.core.customerDirectoryDb` |
| **KYC Document Store** | Container: object storage | S3-compatible object storage (on-prem, Egypt) | National ID images, selfies and liveness evidence. Encrypted, retention-managed. | #pii | `bank.core.kycDocStore` |
| **Ledger Database** | Container: database | PostgreSQL (SERIALIZABLE / row locks) | Journal entries, postings, balance snapshots, idempotency keys, outbox. Append-only. | #money | `bank.core.ledgerDb` |
| **Ledger Service** | Container: service | Java 21 / Spring Boot | The only writer of money. Double-entry, append-only, immutable journal; balances derived from it. | #money | `bank.core.ledgerSvc` |
| **Lending Database** | Container: database | PostgreSQL | Applications, contracts, schedules, outbox, idempotency. | #money | `bank.core.lendingDb` |
| **Lending Service** | Container: service | Java 21 / Spring Boot | Loan origination, credit decisioning, schedules, repayments, arrears and provisioning inputs. | #money | `bank.core.lendingSvc` |
| **Payments Database** | Container: database | PostgreSQL | Payment orders, saga state, idempotency keys, outbox. | #money | `bank.core.paymentsDb` |
| **Payments Service** | Container: service | Java 21 / Spring Boot | Internal and domestic (InstaPay, ACH, RTGS) and SWIFT payments. Orchestrates the payment saga. | #money | `bank.core.paymentsSvc` |
| **Product Catalog Service** | Container: service | Java 21 / Spring Boot | Product definitions: account types, fees, interest rates, card and loan products. Versioned. |  | `bank.core.productSvc` |
| **Product Database** | Container: database | PostgreSQL | Versioned product terms and pricing. |  | `bank.core.productDb` |

### Containers: Risk & Compliance

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Audit Search Index** | Container: database | OpenSearch | Searchable audit records for investigations (hot tier). |  | `bank.risk.auditSearch` |
| **Audit Trail Service** | Container: service | Java 21 / Spring Boot (Kafka consumer) | Captures every business event and staff action as a tamper-evident audit record (hash-chained). | #regulatory | `bank.risk.auditSvc` |
| **Audit WORM Archive** | Container: object storage | S3-compatible object storage, Object Lock (WORM) | Immutable long-term retention to meet CBE record-keeping rules. | #regulatory | `bank.risk.auditArchive` |
| **Fraud & AML Case Database** | Container: database | PostgreSQL | Alerts, cases, decisions, STRs with their acknowledgements, and screening results: the durable record. | #regulatory | `bank.risk.fraudCaseDb` |
| **Fraud & AML Service** | Container: service | Java 21 / Spring Boot + rules engine + ML scoring | Real-time scoring of payments and card authorizations, sanctions / PEP screening, AML monitoring from events (postings, payments, logins), case management, STR filing. | #regulatory | `bank.risk.fraudSvc` |
| **Fraud Feature Store** | Container: cache (never source of truth) | Redis | Velocity counters and behavioural features. Rebuildable from events; never the source of truth. |  | `bank.risk.fraudFeatureStore` |
| **Limits Database** | Container: database | PostgreSQL | Limit definitions with their approvals, usage counters, reservations (idempotent), outbox. |  | `bank.risk.limitsDb` |
| **Limits Engine** | Container: service | Java 21 / Spring Boot | Per-customer, per-channel and CBE regulatory limits (e.g. InstaPay daily caps). Atomic reserve / release. | #money | `bank.risk.limitsSvc` |
| **Regulatory Reporting Database** | Container: database | PostgreSQL | Report runs, submitted returns and acknowledgements, sign-off (maker-checker), re-submissions; idempotent per report and period. | #regulatory | `bank.risk.regReportingDb` |
| **Regulatory Reporting Service** | Container: service | Java 21 / Spring Boot | Builds CBE prudential and statistical returns and I-Score monthly data from the regulatory mart (ADR-0011). Report runs only after a passed Ledger tie-out. STRs are filed by Fraud & AML (ADR-0016). | #regulatory | `bank.risk.regReportingSvc` |
| **Relationship Graph** | Container: database | Neo4j | Optional. Mule-account and network analysis for AML. | #optional | `bank.risk.fraudGraph` |

### Containers: Supporting Services

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Batch Job Repository** | Container: database | PostgreSQL | Job executions, checkpoints, business calendar. |  | `bank.supporting.eodDb` |
| **Document Service** | Container: service | Java 21 / Spring Boot | Generates statements, contracts and advices (PDF); e-signature hand-off; retention. |  | `bank.supporting.documentSvc` |
| **Document Store** | Container: object storage | S3-compatible object storage (on-prem, Egypt) | Generated statements and contracts. | #pii | `bank.supporting.documentStore` |
| **End-of-Day Batch** | Container: service | Java 21 / Spring Batch (scheduled) | Takes the business date from cut-off to close: interest and fee runs, loan billing, statement triggers. Idempotent per business date (ADR-0017). |  | `bank.supporting.eodBatch` |
| **General Ledger Service** | Container: service | Java 21 / Spring Boot | Maps sub-ledger postings to the chart of accounts; daily GL balances and trial balance. | #regulatory | `bank.supporting.glSvc` |
| **GL Database** | Container: database | PostgreSQL | Chart of accounts, mapping rules, GL balances. |  | `bank.supporting.glDb` |
| **Notification Service** | Container: service | Java 21 / Spring Boot (Kafka consumer) | Transaction alerts, OTP fallback, marketing messages with consent. Arabic / English templates. |  | `bank.supporting.notificationSvc` |
| **Notification Store** | Container: database | MongoDB | Optional. Templates and delivery logs. PostgreSQL JSONB is the default if not justified. | #optional | `bank.supporting.notificationDb` |
| **Reconciliation Database** | Container: database | PostgreSQL | Imported statements, match results, breaks. |  | `bank.supporting.reconDb` |
| **Reconciliation Service** | Container: service | Java 21 / Spring Batch | Matches ledger postings to switch and scheme settlement files (InstaPay, ACH, RTGS, Meeza, Visa / Mastercard). | #money | `bank.supporting.reconSvc` |
| **Workflow Database** | Container: database | PostgreSQL | Process instances, tasks, history. |  | `bank.supporting.workflowDb` |
| **Workflow Service** | Container: service | Flowable BPMN on Spring Boot | Human tasks: KYC review, credit approval, maker-checker, recon break investigation. |  | `bank.supporting.workflowSvc` |

### Containers: Platform

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Card Switch Adapter (ACL)** | Container: service | Java 21 / jPOS, ISO 8583 | Anti-corruption layer for Meeza / EBC and Visa / Mastercard, inside the CDE: message parsing, MAC, PIN / CVV / ARQC checks and stand-in (ADR-0014). | #acl #money #pci | `bank.platform.cardSwitchAcl` |
| **Card Switch Database** | Container: database | PostgreSQL | Stand-in decisions and the advices Cards has not confirmed yet. Holds tokens, never PANs. | #money #pci | `bank.platform.cardSwitchDb` |
| **Cyber Recovery Vault** | Container: service | backup platform with immutable (object-lock) storage, isolated network | Pulls encrypted backups through a one-way, time-windowed link; production admins have no credentials here. Copies are immutable for the retention period and scanned before restore. | #security | `bank.platform.backupVault` |
| **Database Activity Monitoring** | Container: service | DAM (e.g. IBM Guardium / Imperva), agents on database hosts | Independent record of every privileged and direct query on sensitive databases, including DBA sessions. Blocks or alerts on DML against append-only tables. | #security | `bank.platform.dbActivityMonitor` |
| **Event Bus** | Container: event bus / queue | Apache Kafka (KRaft), 3+ brokers | Domain events. Topics per bounded context; at-least-once delivery, consumers are idempotent. |  | `bank.platform.eventBus` |
| **HSM Cluster** | Container: hardware appliance | Thales payShield (payment) + Luna (general purpose) | PIN, CVV and EMV keys, MAC keys, token signing keys and database encryption master keys. |  | `bank.platform.hsm` |
| **Legacy Core Adapter (ACL)** | Container: service | Java 21 / Spring Boot | Anti-corruption layer over the legacy core during coexistence and migration. | #acl | `bank.platform.legacyCoreAcl` |
| **Observability Stack** | Container: service | OpenTelemetry Collector, Prometheus, Grafana, Loki, Tempo | Every container exports traces, metrics and logs via OTLP. SLOs and alerting. |  | `bank.platform.observability` |
| **Payment Switch Adapter (ACL)** | Container: service | Java 21 / Spring Boot, ISO 20022, SWIFT MT/MX | Anti-corruption layer: translates domain payment commands to IPN, EG-ACH, RTGS and SWIFT formats and back. | #acl #money | `bank.platform.paymentSwitchAcl` |
| **Privileged Access Management** | Container: service | PAM suite (e.g. CyberArk), session recording | The only path for humans to production hosts and databases: just-in-time, MFA, approved, recorded. | #security | `bank.platform.pam` |
| **Schema Registry** | Container: service | Apicurio Registry | Avro / JSON-Schema contracts for every topic; compatibility checks in CI. |  | `bank.platform.schemaRegistry` |
| **Secrets & Certificate Manager** | Container: service | HashiCorp Vault, HSM auto-unseal | Short-lived database credentials per service, internal PKI for mTLS certificates, encryption-as-a-service. No static passwords in config. | #security | `bank.platform.secretsVault` |
| **SIEM** | Container: service | SIEM platform (e.g. IBM QRadar / Splunk ES), on-prem | Correlates security events from edge, IAM, PAM, audit and infrastructure; detection rules and SOC case management. | #security | `bank.platform.siem` |
| **SWIFT Messaging Interface** | Container: service | SWIFT Alliance Access + Alliance Gateway, in the SWIFT secure zone | Only path to SWIFTNet. Isolated per SWIFT Customer Security Controls Framework: dedicated hosts, operator MFA, jump server, message signing with SWIFT PKI. | #security #money | `bank.platform.swiftGateway` |

### Containers: Data & Analytics

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Analytics Warehouse** | Container: database | ClickHouse cluster | Raw, staging and mart layers. Raw facts deduplicated on event_id (ReplacingMergeTree). Row and column policies; analysts see pseudonymised marts only. | #pii #regulatory | `bank.data.analyticsWarehouse` |
| **BI & MIS Portal** | Container: web application | Apache Superset, on-prem (PostgreSQL metadata) | Dashboards and ad-hoc SQL for finance, risk and management on pseudonymised marts. Read-only warehouse role. |  | `bank.data.biPortal` |
| **Data Catalog & Lineage** | Container: service | OpenMetadata | Optional. Owners, definitions, classification (PII) and lineage of every mart. | #optional | `bank.data.dataCatalog` |
| **Raw Event Archive** | Container: object storage | S3-compatible object storage (MinIO, on-prem Egypt), Parquet, Object Lock | Immutable copy of every ingested event, kept beyond Kafka retention so the warehouse can be rebuilt by replay. | #pii #regulatory | `bank.data.rawEventArchive` |
| **Transformation & Orchestration** | Container: service | dbt Core + Apache Airflow (PostgreSQL metadata) | Builds staging and marts per business date, runs data tests and the daily Ledger / GL tie-out, publishes mart readiness. |  | `bank.data.transformSvc` |
| **Warehouse Ingestion Service** | Container: service | Java 21 / Spring Boot (Kafka consumer) | Consumes every domain topic except the restricted audit topic, validates schemas, archives raw events and loads them into ClickHouse. Idempotent on event_id. |  | `bank.data.ingestSvc` |

## Components

### Accounts Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Account API** | Component | Spring MVC REST controller | Account and balance queries from the channels. |  | `bank.core.accountsSvc.accountApi` |
| **Account Validation API** | Component | gRPC endpoint | Tells Payments whether an account exists and may be debited or credited. |  | `bank.core.accountsSvc.validationApi` |
| **Account Servicing API** | Component | gRPC endpoint | Called by the End-of-Day Batch: lists accounts with status and product version, in partitions. |  | `bank.core.accountsSvc.servicingApi` |
| **Customer Event Consumer** | Component | Java, Kafka consumer | Starts account opening when a customer is onboarded. Drops duplicates by event_id. |  | `bank.core.accountsSvc.customerEvents` |
| **Account Lifecycle Manager** | Component | Java state machine | Open, freeze, dormant and close, plus holds and mandates. Opening is idempotent and also opens the ledger account. |  | `bank.core.accountsSvc.lifecycle` |
| **Ledger Client** | Component | gRPC client, Resilience4j | Opens ledger accounts and reads balances. Nothing here stores a balance. |  | `bank.core.accountsSvc.ledgerClient` |
| **Coexistence Router** | Component | Java | Decides whether an account is served by this platform or still by the legacy core. |  | `bank.core.accountsSvc.coexistenceRouter` |
| **Account Repository** | Component | Spring Data JDBC | Account state, idempotency records and outbox rows in one transaction. |  | `bank.core.accountsSvc.repository` |
| **Outbox Relay** | Component | Java polling publisher | Publishes committed outbox rows to Kafka in order; marks rows sent (ADR-0003). |  | `bank.core.accountsSvc.outboxRelay` |

### Card Tokenization Vault

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Token API** | Component | gRPC endpoint, mTLS | Create a card, tokenize and detokenize. The caller is identified by its mTLS certificate. |  | `bank.core.cardVault.tokenApi` |
| **Detokenization Policy** | Component | Java | Allows detokenization only for the card switch adapter and card production; everything else is denied. |  | `bank.core.cardVault.accessPolicy` |
| **Card Number Issuer** | Component | Java | Generates the PAN from the product BIN range. Returns only the token, last four digits and expiry. |  | `bank.core.cardVault.panIssuer` |
| **Card Production Exporter** | Component | Java, SFTP client | Sends personalisation files to the card bureau, encrypted under a key shared only with the bureau. |  | `bank.core.cardVault.productionExporter` |
| **Token Engine** | Component | Java | Issues format-preserving tokens. The same PAN always gets the same token. |  | `bank.core.cardVault.tokenEngine` |
| **PAN Encryption Adapter** | Component | Java, PKCS#11 client | Encrypts and decrypts PANs in the HSM. Keys never leave it. |  | `bank.core.cardVault.panCrypto` |
| **Key Rotation Job** | Component | Java, scheduled | Re-encrypts records that still use an old key version. |  | `bank.core.cardVault.keyRotation` |
| **Vault Repository** | Component | Spring Data JDBC | Stores token, encrypted PAN, PIN verification value and key version. Never a clear PAN or a PIN. |  | `bank.core.cardVault.repository` |

### Cards Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Card Management API** | Component | Spring MVC REST controller | Issue, activate, block and replace cards; writes carry an Idempotency-Key. |  | `bank.core.cardsSvc.cardApi` |
| **Authorization & Clearing API** | Component | gRPC endpoint | Receives authorizations, stand-in advices and clearing with a card token and the PIN, CVV and ARQC results. Already translated from ISO 8583. |  | `bank.core.cardsSvc.switchApi` |
| **Idempotency Guard** | Component | Java, idempotency table | Returns the stored decision for a repeated scheme reference; rejects a reused key with different content. |  | `bank.core.cardsSvc.idempotencyGuard` |
| **Card Issuing & Lifecycle** | Component | Java state machine | Creates cards and manages their status. The vault generates the PAN and returns only a token. |  | `bank.core.cardsSvc.issuing` |
| **Authorization Engine** | Component | Java | Checks card status, the PIN / CVV / ARQC results, open-to-buy and risk, then approves or declines. |  | `bank.core.cardsSvc.authorizationEngine` |
| **Pre-posting Risk Client** | Component | gRPC clients, Resilience4j | Calls Limits and Fraud with strict timeouts. Fails closed: no decision means decline. |  | `bank.core.cardsSvc.riskClient` |
| **Clearing & Dispute Processor** | Component | Java | Matches clearing records to authorizations, captures or releases holds, handles chargebacks. |  | `bank.core.cardsSvc.clearing` |
| **Ledger Posting Client** | Component | gRPC client | Places holds and posts clearing with an idempotency key taken from the scheme reference. |  | `bank.core.cardsSvc.ledgerClient` |
| **Outbox Relay** | Component | Java polling publisher | Publishes committed outbox rows to Kafka in order; marks rows sent (ADR-0003). |  | `bank.core.cardsSvc.outboxRelay` |

### Customer & KYC Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Customer API** | Component | Spring MVC REST controller | Onboarding, profile, KYC status. Every write carries an Idempotency-Key. Reads are addressed by customer_id. |  | `bank.core.customerSvc.customerApi` |
| **Customer Lookup API** | Component | gRPC endpoint, mTLS | Internal lookups by customer_id. Each calling service gets only the fields it is allowed to see. Every National ID read is recorded for audit (ADR-0016). |  | `bank.core.customerSvc.lookupApi` |
| **Task Decision Consumer** | Component | Java, Kafka consumer | Reads TaskCompleted for KYC reviews. Drops duplicates by event_id. |  | `bank.core.customerSvc.taskEvents` |
| **Onboarding Orchestrator** | Component | Java saga, state persisted on the customer shard | Reserve identity -> eKYC -> sanctions / PEP -> create customer -> confirm identity. Compensates by releasing the reservation. A case in manual review keeps its reservation. |  | `bank.core.customerSvc.onboarding` |
| **Identity Index** | Component | Java, HMAC-SHA256 blind index | Finds or reserves a customer by National ID / mobile. Stores only keyed hashes; the key never leaves the HSM. |  | `bank.core.customerSvc.identityIndex` |
| **Shard Router** | Component | Java, murmur3 bucket + cached shard map | Maps customer_id -> bucket -> shard DataSource. Refreshes the shard map on version change; rejects writes to a bucket being moved. |  | `bank.core.customerSvc.shardRouter` |
| **Customer Repository** | Component | Spring Data JDBC, one DataSource per shard | Single-shard reads and writes. Writes the outbox row in the same transaction as the customer change. |  | `bank.core.customerSvc.customerRepository` |
| **Outbox Relay** | Component | Java polling publisher, one worker per shard | Publishes the outbox of every shard in order, keyed by customer_id so the events of one customer stay ordered in Kafka. |  | `bank.core.customerSvc.outboxRelay` |
| **KYC Document Adapter** | Component | Java, S3 client | Stores ID images and liveness evidence under the customer_id prefix (object storage needs no sharding). |  | `bank.core.customerSvc.kycDocuments` |

### Ledger Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Posting API** | Component | gRPC endpoint | PostTransaction(idempotencyKey, businessDate, legs[]). Holds, postings and reversals. No updates or deletes exist. |  | `bank.core.ledgerSvc.postingApi` |
| **Account & Balance Query API** | Component | gRPC endpoint | Opens ledger accounts; returns available / ledger balance and statement lines, now or as of a business date (postings dated later are left out). Internal account balance = last roll-up + later postings, so it is always exact. |  | `bank.core.ledgerSvc.queryApi` |
| **Idempotency Guard** | Component | Java, idempotency table | Returns the stored result for a repeated key; rejects a reused key with a different payload. |  | `bank.core.ledgerSvc.idempotencyGuard` |
| **Posting Engine** | Component | Java domain model | Validates sum(debits) = sum(credits) per currency, account state and funds; appends journal entry and postings. |  | `bank.core.ledgerSvc.postingEngine` |
| **Balance Projector** | Component | Java | Updates customer balance snapshots in the same transaction (row lock per account, ordered to avoid deadlocks). Skips internal accounts. |  | `bank.core.ledgerSvc.balanceProjector` |
| **Internal Balance Roll-up** | Component | Java, scheduled | Adds committed postings to the snapshots of internal accounts every few seconds, outside the posting transaction. Takes no lock on the posting path (ADR-0015). |  | `bank.core.ledgerSvc.internalRollup` |
| **Business Date Controller** | Component | Java | Moves a date through OPEN, CUT_OFF and CLOSED. After cut-off, customer postings go to the next date; only end-of-day and loan servicing may still post to the old one. Each change of state waits for postings already in progress on that date. Closing records control totals (ADR-0017). |  | `bank.core.ledgerSvc.businessDate` |
| **Integrity Sealer** | Component | Java, SHA-256 hash chain + HSM-signed block seals | After commit, reads the journal in commit-sequence order, chains entry hashes into blocks and signs each block root with an HSM key. Re-verifies the whole chain daily. Off the posting path, so no throughput cost. | #security | `bank.core.ledgerSvc.integritySealer` |
| **Outbox Relay** | Component | Java polling publisher | Reads committed outbox rows in order and publishes them to Kafka; marks rows sent. |  | `bank.core.ledgerSvc.outboxRelay` |

### Lending Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Loan API** | Component | Spring MVC REST controller | Loan applications and loan enquiries. Writes carry an Idempotency-Key. |  | `bank.core.lendingSvc.loanApi` |
| **Servicing API** | Component | gRPC endpoint | Called by the End-of-Day Batch to bill instalments and age arrears. Posts to the date being closed. |  | `bank.core.lendingSvc.servicingApi` |
| **Task Decision Consumer** | Component | Java, Kafka consumer | Reads TaskCompleted for credit approvals. Drops duplicates by event_id. |  | `bank.core.lendingSvc.taskEvents` |
| **Idempotency Guard** | Component | Java, idempotency table | Runs each application request and each business-date run once. |  | `bank.core.lendingSvc.idempotencyGuard` |
| **Loan Origination** | Component | Java state machine | Application -> credit decision -> approval -> contract. Uses the product version valid on the application date. |  | `bank.core.lendingSvc.origination` |
| **Credit Decision Engine** | Component | Java rules | Scores the application with the I-Score report and affordability rules. |  | `bank.core.lendingSvc.creditDecision` |
| **Loan Servicing** | Component | Java domain model | Disbursement, schedules, interest, repayments, arrears and provisioning inputs. |  | `bank.core.lendingSvc.servicing` |
| **Loan Repository** | Component | Spring Data JDBC | Applications, contracts and schedules, with the outbox row in the same transaction. |  | `bank.core.lendingSvc.repository` |
| **Outbox Relay** | Component | Java polling publisher | Publishes committed outbox rows to Kafka in order; marks rows sent (ADR-0003). |  | `bank.core.lendingSvc.outboxRelay` |

### Payments Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Payment API** | Component | Spring MVC REST controller | Accepts transfer requests with an Idempotency-Key header; returns 202 and a payment ID. |  | `bank.core.paymentsSvc.paymentApi` |
| **Idempotency Guard** | Component | Java, idempotency table | Replays the stored response for a repeated key; rejects a reused key with a different body. |  | `bank.core.paymentsSvc.idempotencyGuard` |
| **Payment Saga Orchestrator** | Component | Java state machine, persisted | Validate -> verify signature -> reserve limit -> score -> ledger hold -> send to switch -> post / release. Compensates on failure or timeout. |  | `bank.core.paymentsSvc.paymentSaga` |
| **Payment Signature Verifier** | Component | Java, HTTPS client | Asks IAM to check the device signature over amount, beneficiary and nonce, bound to the Idempotency-Key. Fails closed. Web payments wait here until the customer approves on the phone. Inbound credits skip this step. |  | `bank.core.paymentsSvc.signatureVerifier` |
| **Pre-posting Risk Client** | Component | gRPC clients, Resilience4j | Calls Limits and Fraud with strict timeouts. Fails closed: no decision means no posting. |  | `bank.core.paymentsSvc.riskClient` |
| **Scheme Router** | Component | Java rules | Chooses internal book transfer, InstaPay, ACH, RTGS or SWIFT by amount, currency, cut-off and beneficiary bank. |  | `bank.core.paymentsSvc.schemeRouter` |
| **Inbound Payment Handler** | Component | gRPC endpoint | Receives inbound credits and switch status updates; resumes or starts sagas idempotently by switch reference. |  | `bank.core.paymentsSvc.inboundHandler` |
| **Outbox Relay** | Component | Java polling publisher | Publishes committed outbox rows to Kafka in order. |  | `bank.core.paymentsSvc.outboxRelay` |

### Product Catalog Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Product Query API** | Component | gRPC endpoint | Returns product terms by code and effective date, or by exact version. |  | `bank.core.productSvc.queryApi` |
| **Product Admin API** | Component | Spring MVC REST controller | Staff draft, approve and publish product versions. |  | `bank.core.productSvc.adminApi` |
| **Product Version Manager** | Component | Java domain model | Draft -> approved -> published. The author cannot approve. A published version is never edited; a change creates a new version. |  | `bank.core.productSvc.versionManager` |
| **Product Repository** | Component | Spring Data JDBC | Reads and writes versions. Writes the outbox row in the same transaction as a publication. |  | `bank.core.productSvc.repository` |
| **Outbox Relay** | Component | Java polling publisher | Publishes committed outbox rows to Kafka in order; marks rows sent (ADR-0003). |  | `bank.core.productSvc.outboxRelay` |

### Transformation & Orchestration

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Daily Run DAG** | Component | Apache Airflow, Kafka sensor | Starts when both BusinessDateClosed and GlDayClosed have arrived for a date. |  | `bank.data.transformSvc.runTrigger` |
| **dbt Project** | Component | dbt Core | Models for staging and marts, data tests and tie-out queries. |  | `bank.data.transformSvc.dbtRunner` |
| **Tie-out Gate** | Component | Airflow branch task, Python | Compares mart totals with the Ledger control totals in BusinessDateClosed and with the GL trial balance. A difference blocks publication. |  | `bank.data.transformSvc.tieOutGate` |
| **Mart Publisher** | Component | Airflow task, Kafka producer | Announces the result: MartPublished or TieOutFailed. |  | `bank.data.transformSvc.martPublisher` |
| **Replay DAG** | Component | Apache Airflow, started by hand | Rebuilds the raw layer from the archive for a chosen period. |  | `bank.data.transformSvc.replayJob` |

### Warehouse Ingestion Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Domain Event Consumer** | Component | Java, Kafka consumer | Reads every domain topic in batches, except the restricted audit topic. Commits offsets only after both writes succeed. |  | `bank.data.ingestSvc.eventConsumer` |
| **Schema Validator** | Component | Java, registry client | Checks each event against its registered schema and tags personal data fields. |  | `bank.data.ingestSvc.schemaValidator` |
| **Raw Archive Writer** | Component | Java, Parquet, S3 client | Writes hourly Parquet files, partitioned by topic and date, under Object Lock. |  | `bank.data.ingestSvc.archiveWriter` |
| **Warehouse Loader** | Component | Java, ClickHouse client | Inserts raw facts in blocks; ReplacingMergeTree removes duplicates. |  | `bank.data.ingestSvc.warehouseLoader` |

### Card Switch Adapter (ACL)

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **ISO 8583 Endpoint** | Component | jPOS channel, one per scheme | Holds scheme connections: sign-on, echo and message parsing. |  | `bank.platform.cardSwitchAcl.isoEndpoint` |
| **Card Cryptography Adapter** | Component | Java, payShield host commands | Checks MAC, PIN, CVV and ARQC in the HSM; creates the response cryptogram (ARPC) and MAC. Passes on only pass / fail results. |  | `bank.platform.cardSwitchAcl.cardCrypto` |
| **Message Translator** | Component | Java | Turns ISO 8583 messages into the bank's own model and back. Replaces the PAN with a token and adds the check results. |  | `bank.platform.cardSwitchAcl.translator` |
| **Stand-in Processor** | Component | Java rules | Answers low-risk authorizations below a floor limit while Cards is unavailable. Stores each decision before replying, then sends it to Cards as an advice until Cards confirms. |  | `bank.platform.cardSwitchAcl.standIn` |
| **Clearing File Processor** | Component | Java | Receives scheme clearing files, replaces every PAN with its token and passes them to reconciliation. |  | `bank.platform.cardSwitchAcl.clearingIntake` |

### Legacy Core Adapter (ACL)

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Legacy Account API** | Component | gRPC endpoint | Returns legacy accounts and balances in the platform's own model. |  | `bank.platform.legacyCoreAcl.accountApi` |
| **Model Translator** | Component | Java | Maps legacy account numbers, product codes, statuses and encodings. |  | `bank.platform.legacyCoreAcl.translator` |
| **Legacy Core Client** | Component | Java, vendor API / JDBC, Resilience4j | Read-only access with timeouts, a circuit breaker and a call limit that protects the legacy core. |  | `bank.platform.legacyCoreAcl.legacyClient` |

### Payment Switch Adapter (ACL)

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Payment Command API** | Component | gRPC endpoint | Accepts payment commands in the bank's own model and passes each to the right network adapter. |  | `bank.platform.paymentSwitchAcl.commandApi` |
| **InstaPay Adapter** | Component | Java, ISO 20022 pacs / camt | Instant payments on the IPN. On a timeout it asks for the status; it never sends the payment again. |  | `bank.platform.paymentSwitchAcl.instapayAdapter` |
| **ACH Adapter** | Component | Java, ISO 20022 files | Builds and reads EG-ACH batches by settlement window. |  | `bank.platform.paymentSwitchAcl.achAdapter` |
| **RTGS Adapter** | Component | Java, ISO 20022 | High-value payments within RTGS operating hours. |  | `bank.platform.paymentSwitchAcl.rtgsAdapter` |
| **SWIFT Adapter** | Component | Java, SWIFT MT / MX | Builds cross-border messages and hands them to the secure zone. |  | `bank.platform.paymentSwitchAcl.swiftAdapter` |
| **Inbound Translator** | Component | Java | Turns network messages and status codes into the bank's own model. Drops repeated message IDs. |  | `bank.platform.paymentSwitchAcl.inboundTranslator` |
| **Settlement Report Forwarder** | Component | Java, SFTP | Passes the networks' settlement reports to reconciliation. |  | `bank.platform.paymentSwitchAcl.settlementForwarder` |

### Audit Trail Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Audit Event Consumer** | Component | Java, Kafka consumer | Reads every business and staff-action event. Commits its offset only after the record is archived. |  | `bank.risk.auditSvc.eventConsumer` |
| **Audit Record Builder** | Component | Java | Normalises an event to who, what, when, where and result. Removes data that must not be logged. |  | `bank.risk.auditSvc.recordBuilder` |
| **Hash Chainer** | Component | Java, SHA-256 | Links each record to the previous one and closes batches. |  | `bank.risk.auditSvc.hashChainer` |
| **WORM Archiver** | Component | Java, S3 client | Writes closed batches with Object Lock and a retention date. |  | `bank.risk.auditSvc.archiver` |
| **Search Indexer** | Component | Java, OpenSearch client | Indexes records for investigations. Can be replayed from the archive. |  | `bank.risk.auditSvc.searchIndexer` |
| **Audit Search API** | Component | Spring MVC REST controller | Read-only searches by compliance officers. Records from the restricted audit topic need a separate role. Every search is logged to the SIEM. |  | `bank.risk.auditSvc.searchApi` |
| **SIEM Forwarder** | Component | Java | Forwards staff actions and approvals to the SOC. For the restricted audit topic it sends only that a record exists, never the customer, the case or the type of action (ADR-0016). |  | `bank.risk.auditSvc.siemForwarder` |

### Fraud & AML Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Scoring & Screening API** | Component | gRPC endpoint | Synchronous decisions for payments, card authorizations and onboarding. |  | `bank.risk.fraudSvc.decisionApi` |
| **Case Management API** | Component | Spring MVC REST controller | Alerts and cases for compliance officers. |  | `bank.risk.fraudSvc.caseApi` |
| **Scoring Engine** | Component | Java rules engine + ML model | Combines rules, velocity features and a model score into allow, challenge or deny. |  | `bank.risk.fraudSvc.scoringEngine` |
| **Sanctions & PEP Screening** | Component | Java, fuzzy name matching | Matches names, including Arabic / English transliteration, against sanctions and PEP lists. |  | `bank.risk.fraudSvc.screening` |
| **Activity Event Consumer** | Component | Java, Kafka consumer | Reads postings, payments, logins and device changes. Drops duplicates by event_id. |  | `bank.risk.fraudSvc.eventConsumer` |
| **AML Transaction Monitor** | Component | Java rules | Looks for patterns such as structuring and mule accounts over days or weeks. |  | `bank.risk.fraudSvc.amlMonitor` |
| **Case Manager** | Component | Java state machine | Alert -> case -> decision -> STR. A second officer approves an STR before it is filed. AML alerts and STR approvals stay in the case database; only fraud alerts are published. Writes the outbox row in the same transaction. |  | `bank.risk.fraudSvc.caseManager` |
| **STR Filing Adapter** | Component | Java, secure file / portal client | Adds the identity of the reported person, files the approved STR with the EMLCU and stores the acknowledgement. Does not wait for end of day. |  | `bank.risk.fraudSvc.strFiling` |
| **Outbox Relay** | Component | Java polling publisher | Publishes committed outbox rows to Kafka in order; marks rows sent (ADR-0003). |  | `bank.risk.fraudSvc.outboxRelay` |

### Limits Engine

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Limits API** | Component | gRPC endpoint | Reserve usage or check a limit. Every reservation carries an idempotency key. |  | `bank.risk.limitsSvc.limitsApi` |
| **Limit Policy API** | Component | Spring MVC REST controller | Staff view and change limit definitions. A second person approves each change before it applies. |  | `bank.risk.limitsSvc.policyApi` |
| **Limit Policy Resolver** | Component | Java rules | Finds the limits that apply: customer, channel, product and CBE regulatory caps. The strictest one wins. |  | `bank.risk.limitsSvc.policyResolver` |
| **Reservation Manager** | Component | Java domain model | Reserves usage only if every applicable limit still has room; releases a reservation once. |  | `bank.risk.limitsSvc.reservationManager` |
| **Release Event Consumer** | Component | Java, Kafka consumer | Releases usage when a payment fails or a posting is reversed. |  | `bank.risk.limitsSvc.eventConsumer` |
| **Limits Repository** | Component | Spring Data JDBC, conditional update | Checks and increments a counter in a single SQL statement. Writes the outbox row in the same transaction as a policy change. |  | `bank.risk.limitsSvc.repository` |
| **Outbox Relay** | Component | Java polling publisher | Publishes committed outbox rows to Kafka in order; marks rows sent (ADR-0003). |  | `bank.risk.limitsSvc.outboxRelay` |

### Regulatory Reporting Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Report API** | Component | Spring MVC REST controller | Compliance officers review, approve and follow up reports. |  | `bank.risk.regReportingSvc.reportApi` |
| **Mart Readiness Gate** | Component | Java, Kafka consumer | Releases report runs for a business date on MartPublished; blocks them on TieOutFailed. |  | `bank.risk.regReportingSvc.readinessGate` |
| **Report Builder** | Component | Java, report definitions | Builds CBE returns and I-Score data from versioned mart views, keyed by customer_id. |  | `bank.risk.regReportingSvc.reportBuilder` |
| **Sign-off Control** | Component | Java, maker-checker | The person who prepared a report cannot approve it. A changed report needs a new approval. |  | `bank.risk.regReportingSvc.signOff` |
| **Identity Resolver** | Component | Java, gRPC client | Gets National ID and name for approved I-Score records, in batches. Nothing is stored: values go straight into the encrypted file. |  | `bank.risk.regReportingSvc.identityResolver` |
| **Submission Adapter** | Component | Java, portal / SFTP client | Sends approved reports and records acknowledgements. Submits once per report and period. |  | `bank.risk.regReportingSvc.submission` |
| **Report Repository** | Component | Spring Data JDBC | Runs, sign-offs, submissions and re-submissions. |  | `bank.risk.regReportingSvc.repository` |

### Document Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Document API** | Component | Spring MVC REST controller | Requests, status and download of documents. A repeated request returns the same document. |  | `bank.supporting.documentSvc.documentApi` |
| **Document Generator** | Component | Java, PDF engine | Builds statements, contracts and advices from versioned Arabic / English templates. |  | `bank.supporting.documentSvc.generator` |
| **E-signature Hand-off** | Component | Java | Prepares contracts for signing and stores the signed version. |  | `bank.supporting.documentSvc.signatureHandoff` |
| **Retention Manager** | Component | Java, scheduled | Sets the retention date by document type and deletes expired documents, except those under legal hold. |  | `bank.supporting.documentSvc.retention` |
| **Document Storage Adapter** | Component | Java, S3 client | Stores and reads documents with their metadata and content hash. |  | `bank.supporting.documentSvc.storage` |

### End-of-Day Batch

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Batch Scheduler** | Component | Spring scheduler, single active instance | Starts the run at cut-off according to the business calendar. |  | `bank.supporting.eodBatch.scheduler` |
| **Day-close Orchestrator** | Component | Spring Batch job flow | Runs the steps in order: cut-off, interest and fees, loan billing, close, statements. If a step fails, the date stays at cut-off and operations are alerted. |  | `bank.supporting.eodBatch.dayClose` |
| **Interest & Fee Job** | Component | Spring Batch | Calculates interest and fees in partitions from end-of-day balances and product terms. Posts them to the date being closed, with a key per account and date. |  | `bank.supporting.eodBatch.accrualJob` |
| **Loan Billing Job** | Component | Spring Batch | Asks Lending to bill due instalments and age arrears. |  | `bank.supporting.eodBatch.loanBillingJob` |
| **Statement Job** | Component | Spring Batch | Requests monthly statements at month end. |  | `bank.supporting.eodBatch.statementJob` |
| **Job Repository Adapter** | Component | Spring Batch JobRepository | Executions, checkpoints and calendar. |  | `bank.supporting.eodBatch.jobRepository` |

### General Ledger Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Posting Event Consumer** | Component | Java, Kafka consumer | Reads PostingCommitted, PostingReversed and BusinessDateClosed. Drops duplicates by event_id. |  | `bank.supporting.glSvc.postingConsumer` |
| **Account Mapping Engine** | Component | Java rules | Maps product, account type and transaction type to the chart of accounts. Rules are effective-dated. |  | `bank.supporting.glSvc.mappingEngine` |
| **GL Balance Aggregator** | Component | Java | Adds up debits and credits per GL account and business date. |  | `bank.supporting.glSvc.aggregator` |
| **GL Day Close** | Component | Java | Waits until the GL has every posting of the date: its entry count, debits and credits match the Ledger control totals. Then checks that the trial balance is zero, locks the date and publishes GlDayClosed. Alerts if they do not match in time (ADR-0017). |  | `bank.supporting.glSvc.glDayClose` |
| **GL Repository** | Component | Spring Data JDBC | Chart of accounts, mapping rules, GL balances and outbox rows. |  | `bank.supporting.glSvc.repository` |
| **Outbox Relay** | Component | Java polling publisher | Publishes committed outbox rows to Kafka in order; marks rows sent (ADR-0003). |  | `bank.supporting.glSvc.outboxRelay` |

### Notification Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Notification Event Consumer** | Component | Java, Kafka consumer | Turns business events into notification requests. Drops duplicates by event_id. |  | `bank.supporting.notificationSvc.eventConsumer` |
| **Consent & Channel Selector** | Component | Java rules | Chooses SMS, push or email from the message type, consent and customer preference. |  | `bank.supporting.notificationSvc.channelSelector` |
| **Template Renderer** | Component | Java template engine | Fills the Arabic or English template. Masks account and card numbers. |  | `bank.supporting.notificationSvc.renderer` |
| **Channel Dispatcher** | Component | Java, HTTP clients, Resilience4j | Sends through the provider, retries, and falls back to another channel. |  | `bank.supporting.notificationSvc.dispatcher` |
| **Notification Repository** | Component | Java, database client | Templates, processed event IDs and delivery logs. |  | `bank.supporting.notificationSvc.repository` |

### Reconciliation Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Posting Event Consumer** | Component | Java, Kafka consumer | Stores internal postings, reversals and completed payments. Passes on investigation decisions and failed tie-outs. Drops duplicates by event_id. |  | `bank.supporting.reconSvc.eventConsumer` |
| **Settlement File Intake** | Component | Spring Batch, SFTP | Checks, parses and loads settlement and clearing files. A file is loaded once, identified by its hash. |  | `bank.supporting.reconSvc.fileIntake` |
| **Matching Engine** | Component | Spring Batch | Matches by reference, amount, currency and date, with tolerance rules per scheme. |  | `bank.supporting.reconSvc.matchingEngine` |
| **Break Manager** | Component | Java state machine | Classifies unmatched items, tracks their age and opens investigations. |  | `bank.supporting.reconSvc.breakManager` |
| **Reconciliation Repository** | Component | Spring Data JDBC | Imported items, match results and breaks. |  | `bank.supporting.reconSvc.repository` |

### Workflow Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Task API** | Component | Spring MVC REST controller | Services open tasks here; staff list, claim and decide them. |  | `bank.supporting.workflowSvc.taskApi` |
| **Assignment & Maker-Checker Policy** | Component | Java rules | Routes tasks by role and amount, and blocks self-approval. |  | `bank.supporting.workflowSvc.assignmentPolicy` |
| **Process Engine** | Component | Flowable BPMN | Runs KYC review, credit approval, maker-checker and break investigation, with deadlines and escalation. |  | `bank.supporting.workflowSvc.processEngine` |
| **Decision Publisher** | Component | Java, Flowable listener | Writes TaskCompleted to the outbox in the same transaction as the decision. |  | `bank.supporting.workflowSvc.decisionPublisher` |
| **Outbox Relay** | Component | Java polling publisher | Publishes committed outbox rows to Kafka in order; marks rows sent (ADR-0003). |  | `bank.supporting.workflowSvc.outboxRelay` |

## Relationships

Grouped by the domain of the source element. **Style**: `sync` = request / response; `async` = Kafka event via transactional outbox.

### From Retail Customer

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Retail Customer | Internet Banking Web App | Banks using | HTTPS | sync |
| Retail Customer | Mobile Banking App | Banks using | HTTPS | sync |

### From Bank Operations Staff

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Bank Operations Staff | Back-office Portal | Reviews KYC, handles operations and recon breaks | HTTPS (corporate network / VPN) | sync |
| Bank Operations Staff | Observability Stack | Monitors SLOs, traces and logs (SRE on-call) | HTTPS (Grafana) | sync |
| Bank Operations Staff | Privileged Access Management | Requests privileged access to hosts and databases (MFA, approval) | HTTPS | sync |

### From Compliance & Risk Officer

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Compliance & Risk Officer | Back-office Portal | Works AML / fraud cases, signs off CBE reports | HTTPS (corporate network / VPN) | sync |

### From Finance & Risk Analyst

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Finance & Risk Analyst | BI & MIS Portal | Views dashboards, runs ad-hoc queries | HTTPS (corporate network / VPN) | sync |

### From Security Operations (SOC) Analyst

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Security Operations (SOC) Analyst | SIEM | Triages alerts, runs investigations | HTTPS | sync |

### From Card Schemes & Switch

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Meeza / EBC Switch | Card Switch Adapter (ACL) › ISO 8583 Endpoint | Sends authorizations and clearing | ISO 8583 over TCP | sync |
| Visa / Mastercard | Card Switch Adapter (ACL) › ISO 8583 Endpoint | Sends authorizations and clearing | ISO 8583 over TCP | sync |

### From Content Delivery Network (CDN)

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Content Delivery Network (CDN) | WAF & Anti-DDoS | Fetches assets from origin on cache miss | HTTPS, origin auth header, CDN IP allow-list | sync |

### From Channels & Edge

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| API Gateway | Accounts Service › Account API | Routes account / balance queries | HTTPS / JSON | sync |
| API Gateway | Audit Trail Service › Audit Search API | Routes audit searches | HTTPS / JSON | sync |
| API Gateway | Cards Service › Card Management API | Routes card management | HTTPS / JSON | sync |
| API Gateway | Customer & KYC Service › Customer API | Routes onboarding / profile | HTTPS / JSON | sync |
| API Gateway | Document Service › Document API | Routes statement and contract downloads | HTTPS / JSON | sync |
| API Gateway | Fraud & AML Service › Case Management API | Routes case management | HTTPS / JSON | sync |
| API Gateway | Identity & Access Management | Validates tokens (JWKS, introspection) | HTTPS | sync |
| API Gateway | Lending Service › Loan API | Routes loan applications | HTTPS / JSON | sync |
| API Gateway | Limits Engine › Limit Policy API | Routes limit changes | HTTPS / JSON | sync |
| API Gateway | Payments Service › Payment API | Routes transfers (Idempotency-Key header) | HTTPS / JSON | sync |
| API Gateway | Product Catalog Service › Product Admin API | Routes product changes | HTTPS / JSON | sync |
| API Gateway | Regulatory Reporting Service › Report API | Routes report review and sign-off | HTTPS / JSON | sync |
| API Gateway | Workflow Service › Task API | Routes staff tasks and approvals | HTTPS / JSON | sync |
| Back-office Portal | API Gateway | Calls staff APIs (internal ingress only, never internet-exposed) | HTTPS / JSON, corporate network | sync |
| Back-office Portal | Identity & Access Management | Staff SSO | OIDC | sync |
| Identity & Access Management | Corporate Directory | Federates staff identities and groups | LDAPS / Kerberos | sync |
| Identity & Access Management | Device Attestation Services | Verifies integrity token at login and device binding | HTTPS | sync |
| Identity & Access Management | Event Bus | Publishes LoginSucceeded, LoginFailed, DeviceBound | Kafka (outbox, Keycloak event listener) | async |
| Identity & Access Management | HSM Cluster | Signs tokens with HSM-held keys | PKCS#11 | sync |
| Identity & Access Management | IAM Database | Reads / writes identities | JDBC | sync |
| Identity & Access Management | Secrets & Certificate Manager | Fetches DB credentials and certificates | HTTPS (Kubernetes auth) | sync |
| Identity & Access Management | Session Cache | Stores sessions, OTP counters | RESP | sync |
| Identity & Access Management | SIEM | Sends authentication and device-binding events | Syslog / CEF | sync |
| Identity & Access Management | SMS & Push Providers | Sends OTP and payment approval requests (push) | HTTPS | sync |
| Internet Banking Web App | Content Delivery Network (CDN) | Loads JS / CSS bundles, fonts, images (SRI-checked) | HTTPS, TLS 1.3 | sync |
| Internet Banking Web App | Identity & Access Management | Authenticates (PKCE, MFA) | OIDC (through WAF) | sync |
| Internet Banking Web App | WAF & Anti-DDoS | Loads index.html, calls APIs | HTTPS / JSON, TLS 1.3 | sync |
| Mobile Banking App | Content Delivery Network (CDN) | Loads images and public content | HTTPS, TLS 1.3 | sync |
| Mobile Banking App | Device Attestation Services | Requests integrity token | Play Integrity / App Attest SDK | sync |
| Mobile Banking App | Identity & Access Management | Authenticates (PKCE, MFA) | OIDC (through WAF) | sync |
| Mobile Banking App | WAF & Anti-DDoS | Calls APIs | HTTPS / JSON, TLS 1.3, certificate pinning | sync |
| WAF & Anti-DDoS | API Gateway | Forwards filtered API traffic | HTTPS, mTLS | sync |
| WAF & Anti-DDoS | Identity & Access Management | Forwards OIDC login flows | HTTPS | sync |
| WAF & Anti-DDoS | SIEM | Streams attack, bot and rate-limit events | Syslog / CEF | sync |
| WAF & Anti-DDoS | Static Asset Origin | Forwards index.html and origin fetches | HTTPS | sync |

### From Core Banking

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Accounts Service › Account API | Accounts Service › Coexistence Router | Looks up account | in-process | sync |
| Accounts Service › Account API | Accounts Service › Ledger Client | Requests balances | in-process | sync |
| Accounts Service › Account Lifecycle Manager | Accounts Service › Account Repository | Stores account state | in-process | sync |
| Accounts Service › Account Lifecycle Manager | Accounts Service › Ledger Client | Opens ledger account | in-process | sync |
| Accounts Service › Account Lifecycle Manager | Product Catalog Service › Product Query API | Reads product terms | gRPC | sync |
| Accounts Service › Account Repository | Accounts Database | Reads / writes accounts | JDBC | sync |
| Accounts Service › Account Servicing API | Accounts Service › Account Repository | Reads accounts | in-process | sync |
| Accounts Service › Account Validation API | Accounts Service › Coexistence Router | Looks up account | in-process | sync |
| Accounts Service › Coexistence Router | Accounts Service › Account Repository | Reads migrated accounts | in-process | sync |
| Accounts Service › Coexistence Router | Legacy Core Adapter (ACL) › Legacy Account API | Reads legacy accounts during coexistence | gRPC | sync |
| Accounts Service › Customer Event Consumer | Accounts Service › Account Lifecycle Manager | Requests account opening | in-process | sync |
| Accounts Service › Ledger Client | Ledger Service › Account & Balance Query API | Opens ledger accounts, reads balances | gRPC | sync |
| Accounts Service › Outbox Relay | Accounts Database | Reads unsent outbox rows | JDBC | sync |
| Accounts Service › Outbox Relay | Event Bus | Publishes AccountOpened, AccountStatusChanged | Kafka (outbox) | async |
| Card Tokenization Vault › Card Number Issuer | Card Tokenization Vault › Card Production Exporter | Queues a physical card | in-process | sync |
| Card Tokenization Vault › Card Number Issuer | Card Tokenization Vault › Token Engine | Stores the new PAN, gets its token | in-process | sync |
| Card Tokenization Vault › Card Production Exporter | Card Personalisation Bureau | Sends personalisation files | SFTP, encrypted file | sync |
| Card Tokenization Vault › Card Production Exporter | Card Tokenization Vault › PAN Encryption Adapter | Gets card data encrypted under the bureau key | in-process | sync |
| Card Tokenization Vault › Detokenization Policy | Card Tokenization Vault › Card Number Issuer | Passes card creation requests | in-process | sync |
| Card Tokenization Vault › Detokenization Policy | Card Tokenization Vault › Token Engine | Passes allowed requests | in-process | sync |
| Card Tokenization Vault › Key Rotation Job | Card Tokenization Vault › PAN Encryption Adapter | Re-encrypts PAN | in-process | sync |
| Card Tokenization Vault › Key Rotation Job | Card Tokenization Vault › Vault Repository | Finds and updates old key versions | in-process | sync |
| Card Tokenization Vault › PAN Encryption Adapter | HSM Cluster | Encrypts / decrypts PAN with HSM-held keys | PKCS#11 | sync |
| Card Tokenization Vault › Token API | Card Tokenization Vault › Detokenization Policy | Checks caller and purpose | in-process | sync |
| Card Tokenization Vault › Token Engine | Card Tokenization Vault › PAN Encryption Adapter | Encrypts / decrypts PAN | in-process | sync |
| Card Tokenization Vault › Token Engine | Card Tokenization Vault › Vault Repository | Reads / writes token records | in-process | sync |
| Card Tokenization Vault › Vault Repository | Card Vault Database | Stores token -> encrypted PAN | JDBC, TLS | sync |
| Cards Service › Authorization & Clearing API | Cards Service › Idempotency Guard | Checks scheme reference | in-process | sync |
| Cards Service › Authorization Engine | Card Limit Cache | Reads open-to-buy and card status | RESP | sync |
| Cards Service › Authorization Engine | Cards Database | Reads / writes cards and authorizations | JDBC | sync |
| Cards Service › Authorization Engine | Cards Service › Ledger Posting Client | Places hold | in-process | sync |
| Cards Service › Authorization Engine | Cards Service › Pre-posting Risk Client | Requests limit and fraud decisions | in-process | sync |
| Cards Service › Card Issuing & Lifecycle | Card Tokenization Vault › Token API | Requests a new card; receives a token, never a PAN | gRPC, mTLS | sync |
| Cards Service › Card Issuing & Lifecycle | Cards Database | Reads / writes card records | JDBC | sync |
| Cards Service › Card Management API | Cards Service › Card Issuing & Lifecycle | Requests card changes | in-process | sync |
| Cards Service › Clearing & Dispute Processor | Cards Database | Reads / writes clearing and disputes | JDBC | sync |
| Cards Service › Clearing & Dispute Processor | Cards Service › Ledger Posting Client | Posts clearing | in-process | sync |
| Cards Service › Idempotency Guard | Cards Database | Reads / inserts idempotency records | JDBC | sync |
| Cards Service › Idempotency Guard | Cards Service › Authorization Engine | Passes new authorizations | in-process | sync |
| Cards Service › Idempotency Guard | Cards Service › Clearing & Dispute Processor | Passes new clearing records | in-process | sync |
| Cards Service › Ledger Posting Client | Ledger Service › Posting API | Posts authorization holds and clearing (idempotent) | gRPC | sync |
| Cards Service › Outbox Relay | Cards Database | Reads unsent outbox rows | JDBC | sync |
| Cards Service › Outbox Relay | Event Bus | Publishes CardIssued, AuthorizationDecided, ClearingPosted | Kafka (outbox) | async |
| Cards Service › Pre-posting Risk Client | Fraud & AML Service › Scoring & Screening API | Scores authorization (sync) | gRPC | sync |
| Cards Service › Pre-posting Risk Client | Limits Engine › Limits API | Checks card and channel limits (sync) | gRPC | sync |
| Core Banking | Secrets & Certificate Manager | Fetch short-lived DB credentials and mTLS certificates | HTTPS (Kubernetes auth) | sync |
| Customer & KYC Service › Customer API | Customer & KYC Service › Customer Repository | Reads / updates profile by customer_id | in-process | sync |
| Customer & KYC Service › Customer API | Customer & KYC Service › Identity Index | Looks up customer by National ID / mobile | in-process | sync |
| Customer & KYC Service › Customer API | Customer & KYC Service › Onboarding Orchestrator | Starts / resumes onboarding | in-process | sync |
| Customer & KYC Service › Customer Lookup API | Customer & KYC Service › Customer Repository | Reads the allowed fields, records identity reads | in-process | sync |
| Customer & KYC Service › Customer Repository | Customer & KYC Service › Shard Router | Resolves shard for customer_id | in-process | sync |
| Customer & KYC Service › Customer Repository | Customer Database (sharded) | Reads / writes one shard per transaction (customer rows + outbox) | JDBC | sync |
| Customer & KYC Service › Identity Index | Customer Directory Database | Inserts / reads blind-index rows (UNIQUE constraint) | JDBC | sync |
| Customer & KYC Service › Identity Index | HSM Cluster | Computes HMAC of National ID / mobile | PKCS#11 | sync |
| Customer & KYC Service › KYC Document Adapter | KYC Document Store | Stores ID images and liveness evidence | S3 API | sync |
| Customer & KYC Service › Onboarding Orchestrator | Customer & KYC Service › Customer Repository | Creates customer and saga state | in-process | sync |
| Customer & KYC Service › Onboarding Orchestrator | Customer & KYC Service › Identity Index | Reserves / confirms / releases identity | in-process | sync |
| Customer & KYC Service › Onboarding Orchestrator | Customer & KYC Service › KYC Document Adapter | Stores ID evidence | in-process | sync |
| Customer & KYC Service › Onboarding Orchestrator | eKYC & National ID Verification | Verifies National ID, OCR and liveness | HTTPS | sync |
| Customer & KYC Service › Onboarding Orchestrator | Fraud & AML Service › Scoring & Screening API | Screens sanctions / PEP lists | gRPC | sync |
| Customer & KYC Service › Onboarding Orchestrator | Workflow Service › Task API | Opens manual KYC review task | HTTPS / JSON | sync |
| Customer & KYC Service › Outbox Relay | Customer & KYC Service › Shard Router | Enumerates shards | in-process | sync |
| Customer & KYC Service › Outbox Relay | Customer Database (sharded) | Reads unsent outbox rows on every shard | JDBC | sync |
| Customer & KYC Service › Outbox Relay | Event Bus | Publishes CustomerOnboarded, KycStatusChanged (key = customer_id); IdentityRead on the restricted audit topic | Kafka (idempotent producer) | async |
| Customer & KYC Service › Shard Router | Customer Directory Database | Loads shard map (bucket -> cluster, map version) | JDBC | sync |
| Customer & KYC Service › Task Decision Consumer | Customer & KYC Service › Onboarding Orchestrator | Resumes onboarding with the review decision | in-process | sync |
| Ledger Service › Account & Balance Query API | Ledger Database | Reads balances and statement lines | JDBC (read replica for statements) | sync |
| Ledger Service › Balance Projector | Ledger Database | Updates customer balance snapshots | JDBC, SELECT ... FOR UPDATE | sync |
| Ledger Service › Business Date Controller | Ledger Database | Stores business calendar state | JDBC | sync |
| Ledger Service › Idempotency Guard | Ledger Database | Reads / inserts idempotency records | JDBC | sync |
| Ledger Service › Idempotency Guard | Ledger Service › Posting Engine | Passes new requests | in-process | sync |
| Ledger Service › Integrity Sealer | Event Bus | Publishes LedgerBlockSealed (archived to WORM by Audit) | Kafka (via outbox) | async |
| Ledger Service › Integrity Sealer | HSM Cluster | Signs block roots (non-exportable signing key) | PKCS#11 | sync |
| Ledger Service › Integrity Sealer | Ledger Database | Reads committed journal in order; stores block seals | JDBC (read-only role on journal tables) | sync |
| Ledger Service › Integrity Sealer | SIEM | Raises critical alert on hash-chain mismatch | Syslog / CEF | sync |
| Ledger Service › Internal Balance Roll-up | Ledger Database | Reads new postings, updates internal account snapshots | JDBC, READ COMMITTED | sync |
| Ledger Service › Outbox Relay | Event Bus | Publishes one event per journal entry (PostingCommitted or PostingReversed), and BusinessDateClosed with control totals | Kafka (idempotent producer) | async |
| Ledger Service › Outbox Relay | Ledger Database | Reads unsent outbox rows | JDBC | sync |
| Ledger Service › Posting API | Ledger Service › Idempotency Guard | Checks idempotency key | in-process | sync |
| Ledger Service › Posting Engine | Ledger Database | Appends journal, postings and outbox row (one transaction) | JDBC, SERIALIZABLE | sync |
| Ledger Service › Posting Engine | Ledger Service › Balance Projector | Applies postings to customer balances | in-process | sync |
| Ledger Service › Posting Engine | Ledger Service › Business Date Controller | Resolves the open business date | in-process | sync |
| Lending Service › Credit Decision Engine | Customer & KYC Service › Customer Lookup API | Gets National ID for the I-Score inquiry | gRPC, mTLS | sync |
| Lending Service › Credit Decision Engine | I-Score | Pulls credit reports | HTTPS | sync |
| Lending Service › Idempotency Guard | Lending Database | Reads / inserts idempotency records | JDBC | sync |
| Lending Service › Idempotency Guard | Lending Service › Loan Origination | Passes new applications | in-process | sync |
| Lending Service › Idempotency Guard | Lending Service › Loan Servicing | Passes new servicing runs | in-process | sync |
| Lending Service › Loan API | Lending Service › Idempotency Guard | Checks Idempotency-Key | in-process | sync |
| Lending Service › Loan Origination | Document Service › Document API | Generates loan contracts | HTTPS / JSON | sync |
| Lending Service › Loan Origination | Lending Service › Credit Decision Engine | Requests credit decision | in-process | sync |
| Lending Service › Loan Origination | Lending Service › Loan Repository | Stores application and contract | in-process | sync |
| Lending Service › Loan Origination | Lending Service › Loan Servicing | Hands over the signed contract | in-process | sync |
| Lending Service › Loan Origination | Product Catalog Service › Product Query API | Reads loan product terms | gRPC | sync |
| Lending Service › Loan Origination | Workflow Service › Task API | Opens credit approval tasks | HTTPS / JSON | sync |
| Lending Service › Loan Repository | Lending Database | Reads / writes applications and contracts | JDBC | sync |
| Lending Service › Loan Servicing | Ledger Service › Posting API | Posts disbursements, repayments and interest (idempotent) | gRPC | sync |
| Lending Service › Loan Servicing | Lending Service › Loan Repository | Stores schedules and arrears | in-process | sync |
| Lending Service › Outbox Relay | Event Bus | Publishes LoanDisbursed, InstalmentDue, LoanInArrears | Kafka (outbox) | async |
| Lending Service › Outbox Relay | Lending Database | Reads unsent outbox rows | JDBC | sync |
| Lending Service › Servicing API | Lending Service › Idempotency Guard | Checks business date and run | in-process | sync |
| Lending Service › Task Decision Consumer | Lending Service › Loan Origination | Resumes the application with the decision | in-process | sync |
| Payments Service › Idempotency Guard | Payments Database | Reads / inserts idempotency records | JDBC | sync |
| Payments Service › Idempotency Guard | Payments Service › Payment Saga Orchestrator | Starts saga for new requests | in-process | sync |
| Payments Service › Inbound Payment Handler | Payments Service › Payment Saga Orchestrator | Resumes / starts saga | in-process | sync |
| Payments Service › Outbox Relay | Event Bus | Publishes PaymentInitiated, PaymentCompleted, PaymentFailed | Kafka (idempotent producer) | async |
| Payments Service › Outbox Relay | Payments Database | Reads unsent outbox rows | JDBC | sync |
| Payments Service › Payment API | Payments Service › Idempotency Guard | Checks Idempotency-Key | in-process | sync |
| Payments Service › Payment Saga Orchestrator | Accounts Service › Account Validation API | Validates debtor / creditor account status | gRPC | sync |
| Payments Service › Payment Saga Orchestrator | Ledger Service › Posting API | Holds, posts and reverses entries (key derived from the Idempotency-Key) | gRPC | sync |
| Payments Service › Payment Saga Orchestrator | Payments Database | Persists saga state and outbox row (one transaction) | JDBC | sync |
| Payments Service › Payment Saga Orchestrator | Payments Service › Payment Signature Verifier | Requests signature check (before limits and fraud) | in-process | sync |
| Payments Service › Payment Saga Orchestrator | Payments Service › Pre-posting Risk Client | Requests limit reservation and fraud score | in-process | sync |
| Payments Service › Payment Saga Orchestrator | Payments Service › Scheme Router | Routes external legs | in-process | sync |
| Payments Service › Payment Signature Verifier | Identity & Access Management | Verifies the payment signature with the bound device key | HTTPS, mTLS | sync |
| Payments Service › Pre-posting Risk Client | Fraud & AML Service › Scoring & Screening API | Scores payment (sync, before posting) | gRPC | sync |
| Payments Service › Pre-posting Risk Client | Limits Engine › Limits API | Reserves limit usage (sync, before posting) | gRPC | sync |
| Payments Service › Scheme Router | Payment Switch Adapter (ACL) › Payment Command API | Sends outbound payments (message ID derived from the Idempotency-Key) | gRPC | sync |
| Product Catalog Service › Outbox Relay | Event Bus | Publishes ProductVersionPublished | Kafka (outbox) | async |
| Product Catalog Service › Outbox Relay | Product Database | Reads unsent outbox rows | JDBC | sync |
| Product Catalog Service › Product Admin API | Product Catalog Service › Product Version Manager | Passes drafts and approvals | in-process | sync |
| Product Catalog Service › Product Query API | Product Catalog Service › Product Repository | Reads the version valid on a date | in-process | sync |
| Product Catalog Service › Product Repository | Product Database | Reads / writes product versions | JDBC | sync |
| Product Catalog Service › Product Version Manager | Product Catalog Service › Product Repository | Stores drafts and published versions | in-process | sync |

### From Risk & Compliance

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Audit Trail Service › Audit Event Consumer | Audit Trail Service › Audit Record Builder | Passes events | in-process | sync |
| Audit Trail Service › Audit Record Builder | Audit Trail Service › Hash Chainer | Passes normalised records | in-process | sync |
| Audit Trail Service › Audit Record Builder | Audit Trail Service › SIEM Forwarder | Passes staff actions | in-process | sync |
| Audit Trail Service › Audit Search API | Audit Search Index | Searches audit records | HTTPS | sync |
| Audit Trail Service › Audit Search API | Audit Trail Service › SIEM Forwarder | Reports who searched what | in-process | sync |
| Audit Trail Service › Hash Chainer | Audit Trail Service › Search Indexer | Passes chained records | in-process | sync |
| Audit Trail Service › Hash Chainer | Audit Trail Service › WORM Archiver | Passes closed batches | in-process | sync |
| Audit Trail Service › Search Indexer | Audit Search Index | Indexes audit records | HTTPS | sync |
| Audit Trail Service › SIEM Forwarder | SIEM | Forwards business audit events (staff actions, approvals) | Kafka / Syslog | sync |
| Audit Trail Service › WORM Archiver | Audit WORM Archive | Archives hash-chained batches | S3 API (Object Lock) | sync |
| Fraud & AML Service › Activity Event Consumer | Fraud & AML Service › AML Transaction Monitor | Passes activity | in-process | sync |
| Fraud & AML Service › Activity Event Consumer | Fraud Feature Store | Updates velocity counters | RESP | sync |
| Fraud & AML Service › AML Transaction Monitor | Fraud & AML Service › Case Manager | Raises AML alert | in-process | sync |
| Fraud & AML Service › AML Transaction Monitor | Relationship Graph | Queries relationship networks | Bolt | sync |
| Fraud & AML Service › Case Management API | Fraud & AML Service › Case Manager | Reads and decides cases | in-process | sync |
| Fraud & AML Service › Case Manager | Fraud & AML Case Database | Stores alerts, cases and decisions | JDBC | sync |
| Fraud & AML Service › Case Manager | Fraud & AML Service › STR Filing Adapter | Passes approved STR | in-process | sync |
| Fraud & AML Service › Outbox Relay | Event Bus | Publishes FraudAlertRaised (fraud only, never AML); StrFiled on the restricted audit topic | Kafka (outbox) | async |
| Fraud & AML Service › Outbox Relay | Fraud & AML Case Database | Reads unsent outbox rows | JDBC | sync |
| Fraud & AML Service › Sanctions & PEP Screening | Fraud & AML Service › Case Manager | Records screening hit | in-process | sync |
| Fraud & AML Service › Scoring & Screening API | Fraud & AML Service › Sanctions & PEP Screening | Requests name screening | in-process | sync |
| Fraud & AML Service › Scoring & Screening API | Fraud & AML Service › Scoring Engine | Requests score | in-process | sync |
| Fraud & AML Service › Scoring Engine | Fraud & AML Service › Case Manager | Raises fraud alert | in-process | sync |
| Fraud & AML Service › Scoring Engine | Fraud Feature Store | Reads / updates features | RESP | sync |
| Fraud & AML Service › STR Filing Adapter | Central Bank of Egypt (CBE) | Files suspicious transaction reports (EMLCU) | EMLCU reporting channel (to confirm) | sync |
| Fraud & AML Service › STR Filing Adapter | Customer & KYC Service › Customer Lookup API | Gets the identity of the reported person | gRPC, mTLS | sync |
| Fraud & AML Service › STR Filing Adapter | Fraud & AML Case Database | Stores filing and acknowledgement | JDBC | sync |
| Limits Engine › Limit Policy API | Limits Engine › Limits Repository | Stores proposed and approved limit changes | in-process | sync |
| Limits Engine › Limit Policy Resolver | Limits Engine › Limits Repository | Reads limit definitions | in-process | sync |
| Limits Engine › Limits API | Limits Engine › Reservation Manager | Requests reservation | in-process | sync |
| Limits Engine › Limits Repository | Limits Database | Reserves / releases usage atomically | JDBC | sync |
| Limits Engine › Outbox Relay | Event Bus | Publishes LimitPolicyChanged | Kafka (outbox) | async |
| Limits Engine › Outbox Relay | Limits Database | Reads unsent outbox rows | JDBC | sync |
| Limits Engine › Release Event Consumer | Limits Engine › Reservation Manager | Requests release | in-process | sync |
| Limits Engine › Reservation Manager | Limits Engine › Limit Policy Resolver | Resolves applicable limits | in-process | sync |
| Limits Engine › Reservation Manager | Limits Engine › Limits Repository | Reserves / releases usage | in-process | sync |
| Regulatory Reporting Service › Identity Resolver | Customer & KYC Service › Customer Lookup API | Gets National ID and name by customer_id | gRPC, mTLS | sync |
| Regulatory Reporting Service › Mart Readiness Gate | Regulatory Reporting Service › Report Builder | Starts report run | in-process | sync |
| Regulatory Reporting Service › Mart Readiness Gate | Regulatory Reporting Service › Report Repository | Records mart status | in-process | sync |
| Regulatory Reporting Service › Report API | Regulatory Reporting Service › Sign-off Control | Passes approvals and rejections | in-process | sync |
| Regulatory Reporting Service › Report Builder | Analytics Warehouse | Reads the regulatory mart | ClickHouse native | sync |
| Regulatory Reporting Service › Report Builder | Regulatory Reporting Service › Report Repository | Stores report | in-process | sync |
| Regulatory Reporting Service › Report Builder | Regulatory Reporting Service › Sign-off Control | Offers report for approval | in-process | sync |
| Regulatory Reporting Service › Report Repository | Regulatory Reporting Database | Records runs, submissions and sign-off | JDBC | sync |
| Regulatory Reporting Service › Sign-off Control | Regulatory Reporting Service › Report Repository | Stores approval | in-process | sync |
| Regulatory Reporting Service › Sign-off Control | Regulatory Reporting Service › Submission Adapter | Releases approved report | in-process | sync |
| Regulatory Reporting Service › Submission Adapter | Central Bank of Egypt (CBE) | Submits prudential and statistical reports | CBE reporting portal / SFTP | sync |
| Regulatory Reporting Service › Submission Adapter | I-Score | Submits monthly credit data | SFTP, encrypted file | sync |
| Regulatory Reporting Service › Submission Adapter | Regulatory Reporting Service › Identity Resolver | Requests identities for I-Score records | in-process | sync |
| Regulatory Reporting Service › Submission Adapter | Regulatory Reporting Service › Report Repository | Stores acknowledgement | in-process | sync |
| Risk & Compliance | Secrets & Certificate Manager | Fetch short-lived DB credentials and mTLS certificates | HTTPS (Kubernetes auth) | sync |

### From Supporting Services

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Document Service › Document API | Document Service › Document Generator | Requests document | in-process | sync |
| Document Service › Document API | Document Service › Document Storage Adapter | Reads document | in-process | sync |
| Document Service › Document Generator | Customer & KYC Service › Customer Lookup API | Gets name, address and language | gRPC, mTLS | sync |
| Document Service › Document Generator | Document Service › Document Storage Adapter | Stores document | in-process | sync |
| Document Service › Document Generator | Document Service › E-signature Hand-off | Passes contracts to sign | in-process | sync |
| Document Service › Document Generator | Ledger Service › Account & Balance Query API | Reads statement lines and balances | gRPC | sync |
| Document Service › Document Storage Adapter | Document Store | Stores generated documents | S3 API | sync |
| Document Service › E-signature Hand-off | Document Service › Document Storage Adapter | Stores signed version | in-process | sync |
| Document Service › Retention Manager | Document Service › Document Storage Adapter | Finds and deletes expired documents | in-process | sync |
| End-of-Day Batch › Batch Scheduler | End-of-Day Batch › Day-close Orchestrator | Starts run for a business date | in-process | sync |
| End-of-Day Batch › Day-close Orchestrator | End-of-Day Batch › Interest & Fee Job | Runs step | in-process | sync |
| End-of-Day Batch › Day-close Orchestrator | End-of-Day Batch › Job Repository Adapter | Stores run state | in-process | sync |
| End-of-Day Batch › Day-close Orchestrator | End-of-Day Batch › Loan Billing Job | Runs step | in-process | sync |
| End-of-Day Batch › Day-close Orchestrator | End-of-Day Batch › Statement Job | Runs step | in-process | sync |
| End-of-Day Batch › Day-close Orchestrator | Ledger Service › Business Date Controller | Moves the date to cut-off, then closes it after the last job | gRPC | sync |
| End-of-Day Batch › Interest & Fee Job | Accounts Service › Account Servicing API | Lists accounts with their product version | gRPC | sync |
| End-of-Day Batch › Interest & Fee Job | End-of-Day Batch › Job Repository Adapter | Stores checkpoints | in-process | sync |
| End-of-Day Batch › Interest & Fee Job | Ledger Service › Account & Balance Query API | Reads balances as of the date being closed | gRPC | sync |
| End-of-Day Batch › Interest & Fee Job | Ledger Service › Posting API | Posts accruals and fees (idempotent per business date) | gRPC | sync |
| End-of-Day Batch › Interest & Fee Job | Product Catalog Service › Product Query API | Reads interest rates and fees | gRPC | sync |
| End-of-Day Batch › Job Repository Adapter | Batch Job Repository | Checkpoints jobs | JDBC | sync |
| End-of-Day Batch › Loan Billing Job | Lending Service › Servicing API | Triggers instalment billing and arrears ageing | gRPC | sync |
| End-of-Day Batch › Statement Job | Document Service › Document API | Triggers monthly statements | HTTPS / JSON | sync |
| General Ledger Service › Account Mapping Engine | General Ledger Service › GL Balance Aggregator | Passes mapped lines | in-process | sync |
| General Ledger Service › Account Mapping Engine | General Ledger Service › GL Repository | Reads mapping rules | in-process | sync |
| General Ledger Service › GL Balance Aggregator | General Ledger Service › GL Repository | Updates GL balances | in-process | sync |
| General Ledger Service › GL Day Close | General Ledger Service › GL Repository | Reads trial balance, locks the date | in-process | sync |
| General Ledger Service › GL Repository | GL Database | Writes GL balances | JDBC | sync |
| General Ledger Service › Outbox Relay | Event Bus | Publishes GlDayClosed | Kafka (outbox) | async |
| General Ledger Service › Outbox Relay | GL Database | Reads unsent outbox rows | JDBC | sync |
| General Ledger Service › Posting Event Consumer | General Ledger Service › Account Mapping Engine | Passes postings | in-process | sync |
| General Ledger Service › Posting Event Consumer | General Ledger Service › GL Day Close | Passes BusinessDateClosed with control totals | in-process | sync |
| Notification Service › Channel Dispatcher | Notification Service › Notification Repository | Writes delivery log | in-process | sync |
| Notification Service › Channel Dispatcher | SMS & Push Providers | Sends SMS, push and email | HTTPS | sync |
| Notification Service › Consent & Channel Selector | Customer & KYC Service › Customer Lookup API | Gets mobile number, email, language and consent | gRPC, mTLS | sync |
| Notification Service › Consent & Channel Selector | Identity & Access Management | Gets push tokens of the bound devices | HTTPS, mTLS | sync |
| Notification Service › Consent & Channel Selector | Notification Service › Template Renderer | Passes chosen channel and language | in-process | sync |
| Notification Service › Notification Event Consumer | Notification Service › Consent & Channel Selector | Passes notification request | in-process | sync |
| Notification Service › Notification Event Consumer | Notification Service › Notification Repository | Checks for duplicates | in-process | sync |
| Notification Service › Notification Repository | Notification Store | Reads templates, writes delivery logs | MongoDB wire protocol | sync |
| Notification Service › Template Renderer | Notification Service › Channel Dispatcher | Passes rendered message | in-process | sync |
| Notification Service › Template Renderer | Notification Service › Notification Repository | Reads template | in-process | sync |
| Reconciliation Service › Break Manager | Reconciliation Service › Reconciliation Repository | Stores breaks | in-process | sync |
| Reconciliation Service › Break Manager | Workflow Service › Task API | Opens break investigation tasks | HTTPS / JSON | sync |
| Reconciliation Service › Matching Engine | Reconciliation Service › Break Manager | Passes unmatched items | in-process | sync |
| Reconciliation Service › Matching Engine | Reconciliation Service › Reconciliation Repository | Reads items, stores matches | in-process | sync |
| Reconciliation Service › Posting Event Consumer | Reconciliation Service › Break Manager | Passes investigation decisions and failed tie-outs | in-process | sync |
| Reconciliation Service › Posting Event Consumer | Reconciliation Service › Reconciliation Repository | Stores internal items | in-process | sync |
| Reconciliation Service › Reconciliation Repository | Reconciliation Database | Stores matches and breaks | JDBC | sync |
| Reconciliation Service › Settlement File Intake | Reconciliation Service › Matching Engine | Starts matching run | in-process | sync |
| Reconciliation Service › Settlement File Intake | Reconciliation Service › Reconciliation Repository | Stores external items | in-process | sync |
| Supporting Services | Secrets & Certificate Manager | Fetch short-lived DB credentials and mTLS certificates | HTTPS (Kubernetes auth) | sync |
| Workflow Service › Assignment & Maker-Checker Policy | Workflow Service › Process Engine | Passes allowed actions | in-process | sync |
| Workflow Service › Decision Publisher | Workflow Database | Inserts outbox row | JDBC | sync |
| Workflow Service › Outbox Relay | Event Bus | Publishes TaskCompleted (approval decisions) | Kafka (outbox) | async |
| Workflow Service › Outbox Relay | Workflow Database | Reads unsent outbox rows | JDBC | sync |
| Workflow Service › Process Engine | Workflow Database | Persists process state | JDBC | sync |
| Workflow Service › Process Engine | Workflow Service › Decision Publisher | Reports completed task | in-process | sync |
| Workflow Service › Task API | Workflow Service › Assignment & Maker-Checker Policy | Checks role and maker | in-process | sync |

### From Platform

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Card Switch Adapter (ACL) | Secrets & Certificate Manager | Fetches DB credentials and certificates | HTTPS (Kubernetes auth) | sync |
| Card Switch Adapter (ACL) › Card Cryptography Adapter | Card Tokenization Vault › Token API | Reads the PIN verification value | gRPC, mTLS | sync |
| Card Switch Adapter (ACL) › Card Cryptography Adapter | HSM Cluster | Verifies MAC, PIN, CVV and ARQC; creates ARPC and MAC | TCP (host command set) | sync |
| Card Switch Adapter (ACL) › Clearing File Processor | Card Tokenization Vault › Token API | Tokenizes PANs in clearing files | gRPC, mTLS | sync |
| Card Switch Adapter (ACL) › Clearing File Processor | Reconciliation Service › Settlement File Intake | Delivers tokenized clearing files | SFTP drop / gRPC | sync |
| Card Switch Adapter (ACL) › ISO 8583 Endpoint | Card Switch Adapter (ACL) › Card Cryptography Adapter | Checks MAC, PIN, CVV and ARQC | in-process | sync |
| Card Switch Adapter (ACL) › ISO 8583 Endpoint | Card Switch Adapter (ACL) › Clearing File Processor | Passes clearing data | in-process | sync |
| Card Switch Adapter (ACL) › ISO 8583 Endpoint | Card Switch Adapter (ACL) › Message Translator | Passes parsed messages | in-process | sync |
| Card Switch Adapter (ACL) › Message Translator | Card Switch Adapter (ACL) › Stand-in Processor | Falls back on a Cards timeout | in-process | sync |
| Card Switch Adapter (ACL) › Message Translator | Card Tokenization Vault › Token API | Detokenizes / tokenizes PAN in scheme messages | gRPC, mTLS | sync |
| Card Switch Adapter (ACL) › Message Translator | Cards Service › Authorization & Clearing API | Forwards authorization and clearing requests | gRPC | sync |
| Card Switch Adapter (ACL) › Stand-in Processor | Card Switch Adapter (ACL) › Message Translator | Returns decision and later advice | in-process | sync |
| Card Switch Adapter (ACL) › Stand-in Processor | Card Switch Database | Stores decisions before replying; tracks unconfirmed advices | JDBC | sync |
| Cyber Recovery Vault | Accounts Database | Pulls encrypted backups | Backup agent, one-way firewall rule | sync |
| Cyber Recovery Vault | Audit WORM Archive | Pulls audit archive copies | S3 replication, object lock | sync |
| Cyber Recovery Vault | Card Vault Database | Pulls backups with encrypted PANs into a separate PCI segment | Backup agent, one-way firewall rule | sync |
| Cyber Recovery Vault | Cards Database | Pulls encrypted backups | Backup agent, one-way firewall rule | sync |
| Cyber Recovery Vault | Customer Database (sharded) | Pulls encrypted backups | Backup agent, one-way firewall rule | sync |
| Cyber Recovery Vault | Customer Directory Database | Pulls encrypted backups | Backup agent, one-way firewall rule | sync |
| Cyber Recovery Vault | IAM Database | Pulls encrypted backups | Backup agent, one-way firewall rule | sync |
| Cyber Recovery Vault | Ledger Database | Pulls encrypted backups (vault initiates; production cannot reach the vault) | Backup agent, one-way firewall rule | sync |
| Cyber Recovery Vault | Lending Database | Pulls encrypted backups | Backup agent, one-way firewall rule | sync |
| Cyber Recovery Vault | Payments Database | Pulls encrypted backups | Backup agent, one-way firewall rule | sync |
| Cyber Recovery Vault | Privileged Access Management | Pulls encrypted configuration backups (needed first in a rebuild) | Backup agent, one-way firewall rule | sync |
| Cyber Recovery Vault | Secrets & Certificate Manager | Pulls encrypted snapshots (needed first in a rebuild) | Vault snapshot, one-way firewall rule | sync |
| Cyber Recovery Vault | SIEM | Sends backup integrity and anomaly alerts | Syslog / CEF | sync |
| Database Activity Monitoring | Card Vault Database | Monitors all queries | DAM agent | sync |
| Database Activity Monitoring | Customer Database (sharded) | Monitors bulk reads of PII | DAM agent | sync |
| Database Activity Monitoring | Ledger Database | Monitors all queries; alerts on UPDATE / DELETE of journal | DAM agent | sync |
| Database Activity Monitoring | SIEM | Sends database activity alerts | Syslog / CEF | sync |
| Event Bus | Accounts Service › Customer Event Consumer | Delivers CustomerOnboarded | Kafka | async |
| Event Bus | Audit Trail Service › Audit Event Consumer | Delivers all business and staff-action events, including the restricted audit topic | Kafka | async |
| Event Bus | Customer & KYC Service › Task Decision Consumer | Delivers TaskCompleted (KYC review) | Kafka | async |
| Event Bus | Fraud & AML Service › Activity Event Consumer | Delivers PostingCommitted, PostingReversed, PaymentInitiated, PaymentCompleted, LoginSucceeded, LoginFailed, DeviceBound | Kafka | async |
| Event Bus | General Ledger Service › Posting Event Consumer | Delivers PostingCommitted, PostingReversed, BusinessDateClosed | Kafka | async |
| Event Bus | Lending Service › Task Decision Consumer | Delivers TaskCompleted (credit approval) | Kafka | async |
| Event Bus | Limits Engine › Release Event Consumer | Delivers PostingReversed, PaymentFailed (to release reservations) | Kafka | async |
| Event Bus | Notification Service › Notification Event Consumer | Delivers PaymentCompleted, AuthorizationDecided, InstalmentDue | Kafka | async |
| Event Bus | Reconciliation Service › Posting Event Consumer | Delivers PostingCommitted, PostingReversed, PaymentCompleted, TaskCompleted, TieOutFailed | Kafka | async |
| Event Bus | Regulatory Reporting Service › Mart Readiness Gate | Delivers MartPublished, TieOutFailed (gate report runs per business date) | Kafka | async |
| Event Bus | Schema Registry | Producers and consumers validate schemas | HTTPS | sync |
| Event Bus | Transformation & Orchestration › Daily Run DAG | Delivers BusinessDateClosed, GlDayClosed (start the daily run) | Kafka | async |
| Event Bus | Warehouse Ingestion Service › Domain Event Consumer | Delivers all domain events (postings, payments, accounts, loans, cards, customers), except the restricted audit topic | Kafka | async |
| Legacy Core Adapter (ACL) › Legacy Account API | Legacy Core Adapter (ACL) › Model Translator | Requests account | in-process | sync |
| Legacy Core Adapter (ACL) › Legacy Core Client | Legacy Core Banking | Reads accounts and balances | Vendor API / DB views | sync |
| Legacy Core Adapter (ACL) › Model Translator | Legacy Core Adapter (ACL) › Legacy Core Client | Reads legacy record | in-process | sync |
| Observability Stack | SIEM | Forwards security-relevant logs (Kubernetes audit, OS, network) | Syslog / CEF | sync |
| Payment Switch Adapter (ACL) › ACH Adapter | EG-ACH | Submits / receives ACH batches | ISO 20022 files, SFTP | sync |
| Payment Switch Adapter (ACL) › ACH Adapter | Payment Switch Adapter (ACL) › Inbound Translator | Passes credits and returns | in-process | sync |
| Payment Switch Adapter (ACL) › ACH Adapter | Payment Switch Adapter (ACL) › Settlement Report Forwarder | Passes settlement report | in-process | sync |
| Payment Switch Adapter (ACL) › Inbound Translator | Payments Service › Inbound Payment Handler | Delivers inbound credits and status updates | gRPC | sync |
| Payment Switch Adapter (ACL) › InstaPay Adapter | IPN / InstaPay | Sends / receives instant payments | ISO 20022 over MQ / HTTPS | sync |
| Payment Switch Adapter (ACL) › InstaPay Adapter | Payment Switch Adapter (ACL) › Inbound Translator | Passes credits and status | in-process | sync |
| Payment Switch Adapter (ACL) › InstaPay Adapter | Payment Switch Adapter (ACL) › Settlement Report Forwarder | Passes settlement report | in-process | sync |
| Payment Switch Adapter (ACL) › Payment Command API | Payment Switch Adapter (ACL) › ACH Adapter | Passes ACH payments | in-process | sync |
| Payment Switch Adapter (ACL) › Payment Command API | Payment Switch Adapter (ACL) › InstaPay Adapter | Passes instant payments | in-process | sync |
| Payment Switch Adapter (ACL) › Payment Command API | Payment Switch Adapter (ACL) › RTGS Adapter | Passes high-value payments | in-process | sync |
| Payment Switch Adapter (ACL) › Payment Command API | Payment Switch Adapter (ACL) › SWIFT Adapter | Passes cross-border payments | in-process | sync |
| Payment Switch Adapter (ACL) › RTGS Adapter | CBE RTGS | Sends high-value payments | ISO 20022 | sync |
| Payment Switch Adapter (ACL) › RTGS Adapter | Payment Switch Adapter (ACL) › Inbound Translator | Passes credits and status | in-process | sync |
| Payment Switch Adapter (ACL) › RTGS Adapter | Payment Switch Adapter (ACL) › Settlement Report Forwarder | Passes settlement report | in-process | sync |
| Payment Switch Adapter (ACL) › Settlement Report Forwarder | Reconciliation Service › Settlement File Intake | Delivers settlement reports | SFTP drop / gRPC | sync |
| Payment Switch Adapter (ACL) › SWIFT Adapter | Payment Switch Adapter (ACL) › Inbound Translator | Passes credits and status | in-process | sync |
| Payment Switch Adapter (ACL) › SWIFT Adapter | SWIFT Messaging Interface | Hands over cross-border messages | MQ / file transfer, mTLS | sync |
| Privileged Access Management | Core Banking | Brokers recorded admin sessions to servers and databases | SSH / database protocols (proxied) | sync |
| Privileged Access Management | Corporate Directory | Authenticates administrators | LDAPS | sync |
| Privileged Access Management | SIEM | Sends session and approval logs | Syslog / CEF | sync |
| Secrets & Certificate Manager | HSM Cluster | Auto-unseal and root CA keys | PKCS#11 | sync |
| SWIFT Messaging Interface | HSM Cluster | Signs and verifies with SWIFT PKI keys (dedicated HSM partition) | PKCS#11 | sync |
| SWIFT Messaging Interface | SIEM | Sends operator and message logs | Syslog / CEF | sync |
| SWIFT Messaging Interface | SWIFT | Sends / receives cross-border messages | SWIFTNet (MT / MX), Alliance Gateway | sync |

### From Data & Analytics

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Analytics Warehouse | SIEM | Ships query and access logs | Syslog / Kafka | sync |
| BI & MIS Portal | Analytics Warehouse | Queries pseudonymised marts (read-only role) | ClickHouse HTTP | sync |
| BI & MIS Portal | Identity & Access Management | Authenticates staff (SSO, roles) | OIDC | sync |
| Data Catalog & Lineage | Analytics Warehouse | Harvests schemas, classification and lineage | ClickHouse native | sync |
| Transformation & Orchestration › Daily Run DAG | Transformation & Orchestration › dbt Project | Runs models and tests | Airflow task | sync |
| Transformation & Orchestration › dbt Project | Analytics Warehouse | Builds marts, runs data tests and the Ledger / GL tie-out | ClickHouse native | sync |
| Transformation & Orchestration › dbt Project | Transformation & Orchestration › Tie-out Gate | Passes test and tie-out results | Airflow task | sync |
| Transformation & Orchestration › Mart Publisher | Event Bus | Publishes MartPublished, TieOutFailed | Kafka | async |
| Transformation & Orchestration › Replay DAG | Analytics Warehouse | Reloads raw facts | ClickHouse native | sync |
| Transformation & Orchestration › Replay DAG | Raw Event Archive | Replays raw events to rebuild the warehouse | S3 API | sync |
| Transformation & Orchestration › Replay DAG | Transformation & Orchestration › dbt Project | Rebuilds staging and marts | Airflow task | sync |
| Transformation & Orchestration › Tie-out Gate | Transformation & Orchestration › Mart Publisher | Passes the decision | Airflow task | sync |
| Warehouse Ingestion Service › Domain Event Consumer | Warehouse Ingestion Service › Schema Validator | Passes event batch | in-process | sync |
| Warehouse Ingestion Service › Raw Archive Writer | Raw Event Archive | Archives raw events (Parquet, hourly) | S3 API (Object Lock) | sync |
| Warehouse Ingestion Service › Schema Validator | Schema Registry | Resolves and validates event schemas | HTTPS | sync |
| Warehouse Ingestion Service › Schema Validator | Warehouse Ingestion Service › Raw Archive Writer | Passes valid events | in-process | sync |
| Warehouse Ingestion Service › Schema Validator | Warehouse Ingestion Service › Warehouse Loader | Passes valid events | in-process | sync |
| Warehouse Ingestion Service › Warehouse Loader | Analytics Warehouse | Inserts raw facts, deduplicated on event_id | ClickHouse native | sync |
