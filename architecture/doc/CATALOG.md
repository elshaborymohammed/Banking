# LikeC4 model catalogue

> Generated from the LikeC4 model in this folder by `./gradlew likec4Catalog`. Do not edit by hand:
> change the `.c4` files and regenerate.

| Item | Count |
| --- | --- |
| People | 5 |
| External systems | 16 |
| Domains (bounded contexts) | 6 |
| Containers (incl. data stores) | 70 |
| Components | 22 |
| Relationships | 189 |
| Views | 29 |

## Views

| View ID | Level | Folder | Title | Nodes | Edges | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `index` | L1 | (top level) | L1 · System Context: Banking Platform | 13 | 13 | views/context.c4 |
| `domainMap` | L2 | L2 · Containers | Domain map: bounded contexts of the Banking Platform | 10 | 22 | views/containers.c4 |
| `fullSystem` | L2 | L2 · Containers | Full system: all containers of the Banking Platform | 88 | 152 | views/containers.c4 |
| `channels` | L2 | L2 · Containers | Channels & Edge | 15 | 17 | views/containers.c4 |
| `edgeDelivery` | L2 | L2 · Containers | Channels: Static content delivery (CDN) | 10 | 10 | views/containers.c4 |
| `coreOnboarding` | L2 | L2 · Containers | Core: Customer & KYC, Product catalog, Accounts | 16 | 13 | views/containers.c4 |
| `coreMoney` | L2 | L2 · Containers | Core: Payments & Ledger (money path) | 14 | 14 | views/containers.c4 |
| `coreCardsLending` | L2 | L2 · Containers | Core: Cards & Lending | 14 | 14 | views/containers.c4 |
| `riskRealtime` | L2 | L2 · Containers | Risk: Fraud, AML & Limits | 13 | 15 | views/containers.c4 |
| `riskOversight` | L2 | L2 · Containers | Risk: Audit trail & Regulatory reporting | 13 | 8 | views/containers.c4 |
| `supportingOps` | L2 | L2 · Containers | Supporting: Reconciliation, End-of-day & GL | 15 | 12 | views/containers.c4 |
| `supportingEngagement` | L2 | L2 · Containers | Supporting: Notifications, Documents & Workflow | 16 | 12 | views/containers.c4 |
| `platform` | L2 | L2 · Containers | Platform & integration | 13 | 6 | views/containers.c4 |
| `integrations` | L2 | L2 · Containers | External integrations behind anti-corruption layers | 17 | 13 | views/containers.c4 |
| `dataIngestion` | L2 | L2 · Containers | Data & Analytics: Ingestion & storage | 13 | 12 | views/containers.c4 |
| `dataServing` | L2 | L2 · Containers | Data & Analytics: Serving | 14 | 8 | views/containers.c4 |
| `ledgerComponents` | L3 | L3 · Components | Ledger Service | 16 | 20 | views/components.c4 |
| `paymentsComponents` | L3 | L3 · Components | Payments Service | 16 | 16 | views/components.c4 |
| `customerComponents` | L3 | L3 · Components | Customer & KYC Service (sharded database) | 17 | 19 | views/components.c4 |
| `instapayTransfer` | Dynamic | Dynamic | Outbound InstaPay transfer (container level) | 13 | 16 | views/dynamic.c4 |
| `customerOnboarding` | Dynamic | Dynamic | Customer onboarding across shards (component level) | 13 | 13 | views/dynamic.c4 |
| `production` | Deployment | Deployment | Production with DR (money path) | 36 | 44 | deployment.c4 |
| `customerShards` | Deployment | Deployment | Customer Database shards (primary site) | 13 | 5 | deployment.c4 |
| `analyticsTier` | Deployment | Deployment | Analytics tier with DR (ADR-0011) | 14 | 10 | deployment.c4 |
| `securityZones` | Deployment | Deployment | Network trust zones (primary site) | 27 | 30 | deployment.c4 |
| `securityEdge` | Element | Security | Edge & customer authentication | 14 | 18 | views/security.c4 |
| `securityOperations` | Element | Security | Secrets, privileged access & security monitoring | 13 | 11 | views/security.c4 |
| `securityCde` | Element | Security | PCI DSS cardholder data environment | 10 | 9 | views/security.c4 |
| `securityIntegrity` | Element | Security | Data integrity & cyber recovery | 14 | 13 | views/security.c4 |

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
| **Central Bank of Egypt (CBE)** | External Software System | external | Regulator. Receives prudential, AML (EMLCU) and statistical reports. | #regulatory | `cbe` |
| **Egyptian Payment Infrastructure** | External Software System | external | Domestic and cross-border payment switches. | #money | `paymentNetworks` |
| **↳ CBE RTGS** | External Software System | external | Real-time gross settlement for high-value payments and settlement positions. |  | `paymentNetworks.rtgs` |
| **↳ EG-ACH** | External Software System | external | Automated Clearing House for batch credits and debits (salaries, bills). |  | `paymentNetworks.ach` |
| **↳ IPN / InstaPay** | External Software System | external, ISO 20022 | Instant Payment Network for real-time retail transfers. |  | `paymentNetworks.instapay` |
| **↳ SWIFT** | External Software System | external, MT/MX | Cross-border payments. |  | `paymentNetworks.swift` |
| **Card Schemes & Switch** | External Software System | external, ISO 8583 | Card authorization and clearing. | #money | `cardSchemes` |
| **↳ Meeza / EBC Switch** | External Software System | external, ISO 8583 | National card scheme operated by Egyptian Banks Company. |  | `cardSchemes.meeza` |
| **↳ Visa / Mastercard** | External Software System | external, ISO 8583 | International card schemes. |  | `cardSchemes.intlSchemes` |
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
| **Platform** | Kafka event bus, anti-corruption layers, HSM, observability. | 13 | `bank.platform` |
| **Data & Analytics** | Event-fed analytics warehouse, raw event archive, transformations, BI and MIS (ADR-0011). | 6 | `bank.data` |

### Containers: Channels & Edge

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **API Gateway** | Container: service | Kong Gateway | Single entry point. TLS termination, token validation, rate limiting, request IDs, WAF in front. |  | `bank.channels.apiGateway` |
| **Back-office Portal** | Container: web application | TypeScript / React SPA | Staff portal: KYC review, case management, maker-checker approvals, recon breaks. |  | `bank.channels.backofficePortal` |
| **IAM Database** | Container: database | PostgreSQL | Identities, credentials, device registrations, consents. | #pii | `bank.channels.iamDb` |
| **Identity & Access Management** | Container: service | Keycloak (OIDC / OAuth 2.1) | Customer and staff identities, MFA / OTP, device binding, sessions, RBAC for staff. | #pii | `bank.channels.iam` |
| **Internet Banking Web App** | Container: web application | TypeScript / React SPA | Retail internet banking in Arabic (RTL) and English. |  | `bank.channels.webApp` |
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
| **Card Tokenization Vault** | Container: service | Java 21 / Spring Boot, in the PCI DSS cardholder data environment | Only place a clear PAN exists. Issues format-preserving tokens; detokenizes only for the card switch adapter and card production. | #security #pci | `bank.core.cardVault` |
| **Card Vault Database** | Container: database | PostgreSQL, PAN encrypted with HSM-held keys | Token <-> encrypted PAN mapping, key version per record for re-encryption. | #security #pci | `bank.core.cardVaultDb` |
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
| **Fraud & AML Case Database** | Container: database | PostgreSQL | Alerts, cases, decisions, STR drafts and screening results: the durable record. | #regulatory | `bank.risk.fraudCaseDb` |
| **Fraud & AML Service** | Container: service | Java 21 / Spring Boot + rules engine + ML scoring | Real-time scoring (payments, card auths, logins), sanctions / PEP screening, AML transaction monitoring, case management. | #regulatory | `bank.risk.fraudSvc` |
| **Fraud Feature Store** | Container: cache (never source of truth) | Redis | Velocity counters and behavioural features. Rebuildable from events; never the source of truth. |  | `bank.risk.fraudFeatureStore` |
| **Limits Database** | Container: database | PostgreSQL | Limit definitions, usage counters, reservations (idempotent). |  | `bank.risk.limitsDb` |
| **Limits Engine** | Container: service | Java 21 / Spring Boot | Per-customer, per-channel and CBE regulatory limits (e.g. InstaPay daily caps). Atomic reserve / release. | #money | `bank.risk.limitsSvc` |
| **Regulatory Reporting Database** | Container: database | PostgreSQL | Report runs, submitted returns and acknowledgements, sign-off (maker-checker), re-submissions; idempotent per report and period. | #regulatory | `bank.risk.regReportingDb` |
| **Regulatory Reporting Service** | Container: service | Java 21 / Spring Boot | Builds CBE prudential and statistical returns, AML / STR submissions and I-Score monthly data from the regulatory mart (ADR-0011). Report runs only after a passed Ledger tie-out. | #regulatory | `bank.risk.regReportingSvc` |
| **Relationship Graph** | Container: database | Neo4j | Optional. Mule-account and network analysis for AML. | #optional | `bank.risk.fraudGraph` |

### Containers: Supporting Services

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Batch Job Repository** | Container: database | PostgreSQL | Job executions, checkpoints, business calendar. |  | `bank.supporting.eodDb` |
| **Document Service** | Container: service | Java 21 / Spring Boot | Generates statements, contracts and advices (PDF); e-signature hand-off; retention. |  | `bank.supporting.documentSvc` |
| **Document Store** | Container: object storage | S3-compatible object storage (on-prem, Egypt) | Generated statements and contracts. | #pii | `bank.supporting.documentStore` |
| **End-of-Day Batch** | Container: service | Java 21 / Spring Batch (scheduled) | Business-date roll, interest accrual and fee runs, loan billing, statement triggers. Idempotent per business date. |  | `bank.supporting.eodBatch` |
| **General Ledger Service** | Container: service | Java 21 / Spring Boot | Maps sub-ledger postings to the chart of accounts; daily GL balances and trial balance. | #regulatory | `bank.supporting.glSvc` |
| **GL Database** | Container: database | PostgreSQL | Chart of accounts, mapping rules, GL balances. |  | `bank.supporting.glDb` |
| **Notification Service** | Container: service | Java 21 / Spring Boot (Kafka consumer) | Transaction alerts, OTP fallback, marketing consents. Arabic / English templates. |  | `bank.supporting.notificationSvc` |
| **Notification Store** | Container: database | MongoDB | Optional. Templates and delivery logs. PostgreSQL JSONB is the default if not justified. | #optional | `bank.supporting.notificationDb` |
| **Reconciliation Database** | Container: database | PostgreSQL | Imported statements, match results, breaks. |  | `bank.supporting.reconDb` |
| **Reconciliation Service** | Container: service | Java 21 / Spring Batch | Matches ledger postings to switch and scheme settlement files (InstaPay, ACH, RTGS, Meeza, Visa / Mastercard). | #money | `bank.supporting.reconSvc` |
| **Workflow Database** | Container: database | PostgreSQL | Process instances, tasks, history. |  | `bank.supporting.workflowDb` |
| **Workflow Service** | Container: service | Flowable BPMN on Spring Boot | Human tasks: KYC review, credit approval, maker-checker, recon break investigation. |  | `bank.supporting.workflowSvc` |

### Containers: Platform

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Card Switch Adapter (ACL)** | Container: service | Java 21 / jPOS, ISO 8583 | Anti-corruption layer for Meeza / EBC and Visa / Mastercard: message parsing, MAC, stand-in rules. | #acl #money | `bank.platform.cardSwitchAcl` |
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
| **Raw Event Archive** | Container: object storage | S3-compatible object storage (MinIO, on-prem Egypt), Parquet, Object Lock | Immutable copy of every event, kept beyond Kafka retention so the warehouse can be rebuilt by replay. | #pii #regulatory | `bank.data.rawEventArchive` |
| **Transformation & Orchestration** | Container: service | dbt Core + Apache Airflow (PostgreSQL metadata) | Builds staging and marts per business date, runs data tests and the daily Ledger / GL tie-out, publishes mart readiness. |  | `bank.data.transformSvc` |
| **Warehouse Ingestion Service** | Container: service | Java 21 / Spring Boot (Kafka consumer) | Consumes every domain topic, validates schemas, archives raw events and loads them into ClickHouse. Idempotent on event_id. |  | `bank.data.ingestSvc` |

## Components

### Customer & KYC Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Customer API** | Component | Spring MVC REST controller | Onboarding, profile, KYC status. Every write carries an Idempotency-Key. Reads are addressed by customer_id. |  | `bank.core.customerSvc.customerApi` |
| **Onboarding Orchestrator** | Component | Java saga, state persisted on the customer shard | Reserve identity -> eKYC -> sanctions / PEP -> create customer -> confirm identity. Compensates by releasing the reservation. |  | `bank.core.customerSvc.onboarding` |
| **Identity Index** | Component | Java, HMAC-SHA256 blind index | Finds or reserves a customer by National ID / mobile. Stores only keyed hashes; the key never leaves the HSM. |  | `bank.core.customerSvc.identityIndex` |
| **Shard Router** | Component | Java, murmur3 bucket + cached shard map | Maps customer_id -> bucket -> shard DataSource. Refreshes the shard map on version change; rejects writes to a bucket being moved. |  | `bank.core.customerSvc.shardRouter` |
| **Customer Repository** | Component | Spring Data JDBC, one DataSource per shard | Single-shard reads and writes. Writes the outbox row in the same transaction as the customer change. |  | `bank.core.customerSvc.customerRepository` |
| **Outbox Relay** | Component | Java polling publisher, one worker per shard | Publishes the outbox of every shard in order, keyed by customer_id so the events of one customer stay ordered in Kafka. |  | `bank.core.customerSvc.outboxRelay` |
| **KYC Document Adapter** | Component | Java, S3 client | Stores ID images and liveness evidence under the customer_id prefix (object storage needs no sharding). |  | `bank.core.customerSvc.kycDocuments` |

### Ledger Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Posting API** | Component | gRPC endpoint | PostTransaction(idempotencyKey, businessDate, legs[]). Holds, postings and reversals. No updates or deletes exist. |  | `bank.core.ledgerSvc.postingApi` |
| **Account & Balance Query API** | Component | gRPC endpoint | Opens ledger accounts; returns available / ledger balance and statement lines. |  | `bank.core.ledgerSvc.queryApi` |
| **Idempotency Guard** | Component | Java, idempotency table | Returns the stored result for a repeated key; rejects a reused key with a different payload. |  | `bank.core.ledgerSvc.idempotencyGuard` |
| **Posting Engine** | Component | Java domain model | Validates sum(debits) = sum(credits) per currency, account state and funds; appends journal entry and postings. |  | `bank.core.ledgerSvc.postingEngine` |
| **Balance Projector** | Component | Java | Updates balance snapshots in the same transaction (row lock per account, ordered to avoid deadlocks). |  | `bank.core.ledgerSvc.balanceProjector` |
| **Business Date Controller** | Component | Java | Opens and closes business dates; postings after cut-off go to the next date. |  | `bank.core.ledgerSvc.businessDate` |
| **Outbox Relay** | Component | Java polling publisher | Reads committed outbox rows in order and publishes them to Kafka; marks rows sent. |  | `bank.core.ledgerSvc.outboxRelay` |
| **Integrity Sealer** | Component | Java, SHA-256 hash chain + HSM-signed block seals | After commit, reads the journal in commit-sequence order, chains entry hashes into blocks and signs each block root with an HSM key. Re-verifies the whole chain daily. Off the posting path, so no throughput cost. | #security | `bank.core.ledgerSvc.integritySealer` |

### Payments Service

| Name | C4 type | Technology | Description | Tags | ID |
| --- | --- | --- | --- | --- | --- |
| **Payment API** | Component | Spring MVC REST controller | Accepts transfer requests with an Idempotency-Key header; returns 202 and a payment ID. |  | `bank.core.paymentsSvc.paymentApi` |
| **Idempotency Guard** | Component | Java, idempotency table | Replays the stored response for a repeated key; rejects a reused key with a different body. |  | `bank.core.paymentsSvc.idempotencyGuard` |
| **Payment Saga Orchestrator** | Component | Java state machine, persisted | Validate -> reserve limit -> score -> ledger hold -> send to switch -> post / release. Compensates on failure or timeout. |  | `bank.core.paymentsSvc.paymentSaga` |
| **Pre-posting Risk Client** | Component | gRPC clients, Resilience4j | Calls Limits and Fraud with strict timeouts. Fails closed: no decision means no posting. |  | `bank.core.paymentsSvc.riskClient` |
| **Scheme Router** | Component | Java rules | Chooses internal book transfer, InstaPay, ACH, RTGS or SWIFT by amount, currency, cut-off and beneficiary bank. |  | `bank.core.paymentsSvc.schemeRouter` |
| **Inbound Payment Handler** | Component | gRPC endpoint | Receives inbound credits and switch status updates; resumes or starts sagas idempotently by switch reference. |  | `bank.core.paymentsSvc.inboundHandler` |
| **Outbox Relay** | Component | Java polling publisher | Publishes committed outbox rows to Kafka in order. |  | `bank.core.paymentsSvc.outboxRelay` |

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

### From Card Schemes & Switch

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Meeza / EBC Switch | Card Switch Adapter (ACL) | Sends authorizations and clearing | ISO 8583 over TCP | sync |
| Visa / Mastercard | Card Switch Adapter (ACL) | Sends authorizations and clearing | ISO 8583 over TCP | sync |

### From Content Delivery Network (CDN)

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Content Delivery Network (CDN) | WAF & Anti-DDoS | Fetches assets from origin on cache miss | HTTPS, origin auth header, CDN IP allow-list | sync |

### From Channels & Edge

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| API Gateway | Accounts Service | Routes account / balance queries | HTTPS / JSON | sync |
| API Gateway | Cards Service | Routes card management | HTTPS / JSON | sync |
| API Gateway | Customer & KYC Service › Customer API | Routes onboarding / profile | HTTPS / JSON | sync |
| API Gateway | Fraud & AML Service | Routes case management | HTTPS / JSON | sync |
| API Gateway | Identity & Access Management | Validates tokens (JWKS, introspection) | HTTPS | sync |
| API Gateway | Lending Service | Routes loan applications | HTTPS / JSON | sync |
| API Gateway | Payments Service › Payment API | Routes transfers (Idempotency-Key header) | HTTPS / JSON | sync |
| API Gateway | Workflow Service | Routes staff tasks and approvals | HTTPS / JSON | sync |
| Back-office Portal | API Gateway | Calls staff APIs (internal ingress only, never internet-exposed) | HTTPS / JSON, corporate network | sync |
| Back-office Portal | Identity & Access Management | Staff SSO | OIDC | sync |
| Identity & Access Management | Corporate Directory | Federates staff identities and groups | LDAPS / Kerberos | sync |
| Identity & Access Management | Device Attestation Services | Verifies integrity token at login and device binding | HTTPS | sync |
| Identity & Access Management | HSM Cluster | Signs tokens with HSM-held keys | PKCS#11 | sync |
| Identity & Access Management | IAM Database | Reads / writes identities | JDBC | sync |
| Identity & Access Management | Secrets & Certificate Manager | Fetches DB credentials and certificates | HTTPS (Kubernetes auth) | sync |
| Identity & Access Management | Session Cache | Stores sessions, OTP counters | RESP | sync |
| Identity & Access Management | SIEM | Sends authentication and device-binding events | Syslog / CEF | sync |
| Identity & Access Management | SMS & Push Providers | Sends OTP | HTTPS | sync |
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
| Accounts Service | Accounts Database | Reads / writes accounts | JDBC | sync |
| Accounts Service | Event Bus | Publishes AccountOpened, AccountStatusChanged | Kafka (outbox) | async |
| Accounts Service | Ledger Service › Account & Balance Query API | Opens ledger accounts, reads balances | gRPC | sync |
| Accounts Service | Legacy Core Adapter (ACL) | Reads legacy accounts during coexistence | gRPC | sync |
| Accounts Service | Product Catalog Service | Reads product terms | gRPC | sync |
| Card Tokenization Vault | Card Vault Database | Stores token -> encrypted PAN | JDBC, TLS | sync |
| Card Tokenization Vault | HSM Cluster | Encrypts / decrypts PAN with HSM-held keys | PKCS#11 | sync |
| Cards Service | Card Limit Cache | Reads open-to-buy and card status | RESP | sync |
| Cards Service | Card Tokenization Vault | Tokenizes PAN at issuing; never stores a clear PAN | gRPC, mTLS | sync |
| Cards Service | Cards Database | Reads / writes cards and authorizations | JDBC | sync |
| Cards Service | Event Bus | Publishes CardIssued, AuthorizationDecided, ClearingPosted | Kafka (outbox) | async |
| Cards Service | Fraud & AML Service | Scores authorization (sync) | gRPC | sync |
| Cards Service | HSM Cluster | Verifies PIN, CVV and ARQC | TCP (host command set) | sync |
| Cards Service | Ledger Service › Posting API | Posts authorization holds and clearing (idempotent) | gRPC | sync |
| Cards Service | Limits Engine | Checks card and channel limits (sync) | gRPC | sync |
| Core Banking | Secrets & Certificate Manager | Fetch short-lived DB credentials and mTLS certificates | HTTPS (Kubernetes auth) | sync |
| Customer & KYC Service › Customer API | Customer & KYC Service › Customer Repository | Reads / updates profile by customer_id | in-process | sync |
| Customer & KYC Service › Customer API | Customer & KYC Service › Identity Index | Looks up customer by National ID / mobile | in-process | sync |
| Customer & KYC Service › Customer API | Customer & KYC Service › Onboarding Orchestrator | Starts / resumes onboarding | in-process | sync |
| Customer & KYC Service › Customer Repository | Customer & KYC Service › Shard Router | Resolves shard for customer_id | in-process | sync |
| Customer & KYC Service › Customer Repository | Customer Database (sharded) | Reads / writes one shard per transaction (customer rows + outbox) | JDBC | sync |
| Customer & KYC Service › Identity Index | Customer Directory Database | Inserts / reads blind-index rows (UNIQUE constraint) | JDBC | sync |
| Customer & KYC Service › Identity Index | HSM Cluster | Computes HMAC of National ID / mobile | PKCS#11 | sync |
| Customer & KYC Service › KYC Document Adapter | KYC Document Store | Stores ID images and liveness evidence | S3 API | sync |
| Customer & KYC Service › Onboarding Orchestrator | Customer & KYC Service › Customer Repository | Creates customer and saga state | in-process | sync |
| Customer & KYC Service › Onboarding Orchestrator | Customer & KYC Service › Identity Index | Reserves / confirms / releases identity | in-process | sync |
| Customer & KYC Service › Onboarding Orchestrator | Customer & KYC Service › KYC Document Adapter | Stores ID evidence | in-process | sync |
| Customer & KYC Service › Onboarding Orchestrator | eKYC & National ID Verification | Verifies National ID, OCR and liveness | HTTPS | sync |
| Customer & KYC Service › Onboarding Orchestrator | Fraud & AML Service | Screens sanctions / PEP lists | gRPC | sync |
| Customer & KYC Service › Onboarding Orchestrator | Workflow Service | Opens manual KYC review task | HTTPS / JSON | sync |
| Customer & KYC Service › Outbox Relay | Customer & KYC Service › Shard Router | Enumerates shards | in-process | sync |
| Customer & KYC Service › Outbox Relay | Customer Database (sharded) | Reads unsent outbox rows on every shard | JDBC | sync |
| Customer & KYC Service › Outbox Relay | Event Bus | Publishes CustomerOnboarded, KycStatusChanged (key = customer_id) | Kafka (idempotent producer) | async |
| Customer & KYC Service › Shard Router | Customer Directory Database | Loads shard map (bucket -> cluster, map version) | JDBC | sync |
| Ledger Service › Account & Balance Query API | Ledger Database | Reads balances and statement lines | JDBC (read replica for statements) | sync |
| Ledger Service › Balance Projector | Ledger Database | Updates balance snapshots | JDBC, SELECT ... FOR UPDATE | sync |
| Ledger Service › Business Date Controller | Ledger Database | Stores business calendar state | JDBC | sync |
| Ledger Service › Idempotency Guard | Ledger Database | Reads / inserts idempotency records | JDBC | sync |
| Ledger Service › Idempotency Guard | Ledger Service › Posting Engine | Passes new requests | in-process | sync |
| Ledger Service › Integrity Sealer | Event Bus | Publishes LedgerBlockSealed (archived to WORM by Audit) | Kafka (via outbox) | async |
| Ledger Service › Integrity Sealer | HSM Cluster | Signs block roots (non-exportable signing key) | PKCS#11 | sync |
| Ledger Service › Integrity Sealer | Ledger Database | Reads committed journal in order; stores block seals | JDBC (read-only role on journal tables) | sync |
| Ledger Service › Integrity Sealer | SIEM | Raises critical alert on hash-chain mismatch | Syslog / CEF | sync |
| Ledger Service › Outbox Relay | Event Bus | Publishes PostingCommitted, PostingReversed | Kafka (idempotent producer) | async |
| Ledger Service › Outbox Relay | Ledger Database | Reads unsent outbox rows | JDBC | sync |
| Ledger Service › Posting API | Ledger Service › Idempotency Guard | Checks idempotency key | in-process | sync |
| Ledger Service › Posting Engine | Ledger Database | Appends journal, postings and outbox row (one transaction) | JDBC, SERIALIZABLE | sync |
| Ledger Service › Posting Engine | Ledger Service › Balance Projector | Applies postings to balances | in-process | sync |
| Ledger Service › Posting Engine | Ledger Service › Business Date Controller | Resolves the open business date | in-process | sync |
| Lending Service | Document Service | Generates loan contracts | HTTPS / JSON | sync |
| Lending Service | Event Bus | Publishes LoanDisbursed, InstalmentDue, LoanInArrears | Kafka (outbox) | async |
| Lending Service | I-Score | Pulls credit reports | HTTPS | sync |
| Lending Service | Ledger Service › Posting API | Posts disbursements, repayments and interest (idempotent) | gRPC | sync |
| Lending Service | Lending Database | Reads / writes applications and contracts | JDBC | sync |
| Lending Service | Product Catalog Service | Reads loan product terms | gRPC | sync |
| Lending Service | Workflow Service | Opens credit approval tasks | HTTPS / JSON | sync |
| Payments Service › Idempotency Guard | Payments Database | Reads / inserts idempotency records | JDBC | sync |
| Payments Service › Idempotency Guard | Payments Service › Payment Saga Orchestrator | Starts saga for new requests | in-process | sync |
| Payments Service › Inbound Payment Handler | Payments Service › Payment Saga Orchestrator | Resumes / starts saga | in-process | sync |
| Payments Service › Outbox Relay | Event Bus | Publishes PaymentInitiated, PaymentCompleted, PaymentFailed | Kafka (idempotent producer) | async |
| Payments Service › Outbox Relay | Payments Database | Reads unsent outbox rows | JDBC | sync |
| Payments Service › Payment API | Payments Service › Idempotency Guard | Checks Idempotency-Key | in-process | sync |
| Payments Service › Payment Saga Orchestrator | Accounts Service | Validates debtor / creditor account status | gRPC | sync |
| Payments Service › Payment Saga Orchestrator | Ledger Service › Posting API | Holds, posts and reverses entries (idempotent) | gRPC | sync |
| Payments Service › Payment Saga Orchestrator | Payments Database | Persists saga state and outbox row (one transaction) | JDBC | sync |
| Payments Service › Payment Saga Orchestrator | Payments Service › Pre-posting Risk Client | Requests limit reservation and fraud score | in-process | sync |
| Payments Service › Payment Saga Orchestrator | Payments Service › Scheme Router | Routes external legs | in-process | sync |
| Payments Service › Pre-posting Risk Client | Fraud & AML Service | Scores payment (sync, before posting) | gRPC | sync |
| Payments Service › Pre-posting Risk Client | Limits Engine | Reserves limit usage (sync, before posting) | gRPC | sync |
| Payments Service › Scheme Router | Payment Switch Adapter (ACL) | Sends outbound payments | gRPC | sync |
| Product Catalog Service | Event Bus | Publishes ProductVersionPublished | Kafka (outbox) | async |
| Product Catalog Service | Product Database | Reads / writes product versions | JDBC | sync |

### From Risk & Compliance

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Audit Trail Service | Audit Search Index | Indexes audit records | HTTPS | sync |
| Audit Trail Service | Audit WORM Archive | Archives hash-chained batches | S3 API (Object Lock) | sync |
| Audit Trail Service | SIEM | Forwards business audit events (staff actions, approvals) | Kafka / Syslog | sync |
| Fraud & AML Service | Event Bus | Publishes FraudAlertRaised, StrFiled | Kafka (outbox) | async |
| Fraud & AML Service | Fraud & AML Case Database | Stores alerts, cases and decisions | JDBC | sync |
| Fraud & AML Service | Fraud Feature Store | Reads / updates features | RESP | sync |
| Fraud & AML Service | Relationship Graph | Queries relationship networks | Bolt | sync |
| Limits Engine | Limits Database | Reserves / releases usage atomically | JDBC | sync |
| Regulatory Reporting Service | Analytics Warehouse | Reads the regulatory mart | ClickHouse native | sync |
| Regulatory Reporting Service | Central Bank of Egypt (CBE) | Submits prudential, statistical and AML reports | CBE reporting portal / SFTP | sync |
| Regulatory Reporting Service | I-Score | Submits monthly credit data | SFTP | sync |
| Regulatory Reporting Service | Regulatory Reporting Database | Records runs, submissions and sign-off | JDBC | sync |
| Risk & Compliance | Secrets & Certificate Manager | Fetch short-lived DB credentials and mTLS certificates | HTTPS (Kubernetes auth) | sync |

### From Supporting Services

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Document Service | Document Store | Stores generated documents | S3 API | sync |
| End-of-Day Batch | Batch Job Repository | Checkpoints jobs | JDBC | sync |
| End-of-Day Batch | Document Service | Triggers monthly statements | HTTPS / JSON | sync |
| End-of-Day Batch | Event Bus | Publishes BusinessDateClosed | Kafka (outbox) | async |
| End-of-Day Batch | Ledger Service › Business Date Controller | Closes the business date | gRPC | sync |
| End-of-Day Batch | Ledger Service › Posting API | Posts accruals and fees (idempotent per business date) | gRPC | sync |
| End-of-Day Batch | Lending Service | Triggers instalment billing and arrears ageing | gRPC | sync |
| General Ledger Service | Event Bus | Publishes GlDayClosed | Kafka (outbox) | async |
| General Ledger Service | GL Database | Writes GL balances | JDBC | sync |
| Notification Service | Notification Store | Reads templates, writes delivery logs | MongoDB wire protocol | sync |
| Notification Service | SMS & Push Providers | Sends SMS, push and email | HTTPS | sync |
| Reconciliation Service | Reconciliation Database | Stores matches and breaks | JDBC | sync |
| Reconciliation Service | Workflow Service | Opens break investigation tasks | HTTPS / JSON | sync |
| Supporting Services | Secrets & Certificate Manager | Fetch short-lived DB credentials and mTLS certificates | HTTPS (Kubernetes auth) | sync |
| Workflow Service | Event Bus | Publishes TaskCompleted (approval decisions) | Kafka (outbox) | async |
| Workflow Service | Workflow Database | Persists process state | JDBC | sync |

### From Platform

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Card Switch Adapter (ACL) | Card Tokenization Vault | Detokenizes / tokenizes PAN in scheme messages | gRPC, mTLS | sync |
| Card Switch Adapter (ACL) | Cards Service | Forwards authorization and clearing requests | gRPC | sync |
| Card Switch Adapter (ACL) | HSM Cluster | Verifies / generates MACs, translates PIN blocks | TCP (host command set) | sync |
| Card Switch Adapter (ACL) | Reconciliation Service | Delivers scheme clearing files | SFTP drop / gRPC | sync |
| Cyber Recovery Vault | Audit WORM Archive | Pulls audit archive copies | S3 replication, object lock | sync |
| Cyber Recovery Vault | Customer Database (sharded) | Pulls encrypted backups | Backup agent, one-way firewall rule | sync |
| Cyber Recovery Vault | Ledger Database | Pulls encrypted backups (vault initiates; production cannot reach the vault) | Backup agent, one-way firewall rule | sync |
| Cyber Recovery Vault | SIEM | Sends backup integrity and anomaly alerts | Syslog / CEF | sync |
| Database Activity Monitoring | Card Vault Database | Monitors all queries | DAM agent | sync |
| Database Activity Monitoring | Customer Database (sharded) | Monitors bulk reads of PII | DAM agent | sync |
| Database Activity Monitoring | Ledger Database | Monitors all queries; alerts on UPDATE / DELETE of journal | DAM agent | sync |
| Database Activity Monitoring | SIEM | Sends database activity alerts | Syslog / CEF | sync |
| Event Bus | Accounts Service | Delivers CustomerOnboarded | Kafka | async |
| Event Bus | Audit Trail Service | Delivers all business and staff-action events | Kafka | async |
| Event Bus | Fraud & AML Service | Delivers postings, payments, logins for AML monitoring | Kafka | async |
| Event Bus | General Ledger Service | Delivers PostingCommitted | Kafka | async |
| Event Bus | Limits Engine | Delivers PostingReversed, PaymentFailed (to release reservations) | Kafka | async |
| Event Bus | Notification Service | Delivers PaymentCompleted, AuthorizationDecided, InstalmentDue | Kafka | async |
| Event Bus | Reconciliation Service | Delivers PostingCommitted, PaymentCompleted | Kafka | async |
| Event Bus | Regulatory Reporting Service | Delivers MartPublished, TieOutFailed (gate report runs per business date) | Kafka | async |
| Event Bus | Schema Registry | Producers and consumers validate schemas | HTTPS | sync |
| Event Bus | Transformation & Orchestration | Delivers BusinessDateClosed, GlDayClosed (start the daily run) | Kafka | async |
| Event Bus | Warehouse Ingestion Service | Delivers all domain events (postings, payments, accounts, loans, cards, customers) | Kafka | async |
| Legacy Core Adapter (ACL) | Legacy Core Banking | Reads accounts and balances | Vendor API / DB views | sync |
| Observability Stack | SIEM | Forwards security-relevant logs (Kubernetes audit, OS, network) | Syslog / CEF | sync |
| Payment Switch Adapter (ACL) | CBE RTGS | Sends high-value payments | ISO 20022 | sync |
| Payment Switch Adapter (ACL) | EG-ACH | Submits / receives ACH batches | ISO 20022 files, SFTP | sync |
| Payment Switch Adapter (ACL) | IPN / InstaPay | Sends / receives instant payments | ISO 20022 over MQ / HTTPS | sync |
| Payment Switch Adapter (ACL) | Payments Service › Inbound Payment Handler | Delivers inbound credits and status updates | gRPC | sync |
| Payment Switch Adapter (ACL) | Reconciliation Service | Delivers settlement reports | SFTP drop / gRPC | sync |
| Payment Switch Adapter (ACL) | SWIFT Messaging Interface | Hands over cross-border messages | MQ / file transfer, mTLS | sync |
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
| Transformation & Orchestration | Analytics Warehouse | Builds marts, runs data tests and the Ledger / GL tie-out | ClickHouse native | sync |
| Transformation & Orchestration | Event Bus | Publishes MartPublished, TieOutFailed | Kafka | async |
| Transformation & Orchestration | Raw Event Archive | Replays raw events to rebuild the warehouse | S3 API | sync |
| Warehouse Ingestion Service | Analytics Warehouse | Inserts raw facts, deduplicated on event_id | ClickHouse native | sync |
| Warehouse Ingestion Service | Raw Event Archive | Archives raw events (Parquet, hourly) | S3 API (Object Lock) | sync |
| Warehouse Ingestion Service | Schema Registry | Resolves and validates event schemas | HTTPS | sync |

### From Security Operations (SOC) Analyst

| From | To | Description | Technology | Style |
| --- | --- | --- | --- | --- |
| Security Operations (SOC) Analyst | SIEM | Triages alerts, runs investigations | HTTPS | sync |
