# Banking Platform: component inventory

A summary of the platform's deployable components, grouped by role. Taken from the LikeC4 model on 2026-12-31.
This file is written by hand. For the generated, always-current list of every element and relationship, see
[CATALOG.md](CATALOG.md) (`./gradlew :architecture:likec4Catalog`).

The platform has 23 microservices, 1 Kafka event bus, 30 data stores and 13 platform and security components.

## Microservices and their data stores

| Domain | Microservice | Technology | Own database | Cache / object storage |
|---|---|---|---|---|
| Core | Customer & KYC Service | Java 21 / Spring Boot | Customer DB: PostgreSQL, 4 shard clusters + directory cluster | KYC Document Store: S3-compatible, on-prem |
| Core | Product Catalog Service | Java 21 / Spring Boot | Product DB: PostgreSQL | |
| Core | Accounts Service | Java 21 / Spring Boot | Accounts DB: PostgreSQL | |
| Core | **Ledger Service** (only it changes money) | Java 21 / Spring Boot | Ledger DB: PostgreSQL, serializable / row locks, sync DR copy; internal balances rolled up (ADR-0015) | |
| Core | Payments Service (saga) | Java 21 / Spring Boot | Payments DB: PostgreSQL, sync DR copy | |
| Core | Cards Service | Java 21 / Spring Boot | Cards DB: PostgreSQL | Card Limit Cache: Redis |
| Core | Card Tokenization Vault (PCI cardholder data environment) | Java 21 / Spring Boot | Card Vault DB: PostgreSQL, PAN encrypted with HSM keys | |
| Core | Lending Service | Java 21 / Spring Boot | Lending DB: PostgreSQL | |
| Risk | Fraud & AML Service | Java 21 / Spring Boot + rules + ML | Case DB: PostgreSQL | Feature Store: Redis; Relationship Graph: Neo4j (optional) |
| Risk | Limits Engine | Java 21 / Spring Boot | Limits DB: PostgreSQL | |
| Risk | Audit Trail Service | Java 21 / Spring Boot (Kafka consumer) | Audit Search Index: OpenSearch | Audit WORM Archive: S3 Object Lock |
| Risk | Regulatory Reporting Service | Java 21 / Spring Boot | Reg Reporting DB: PostgreSQL | Reads the regulatory mart in ClickHouse |
| Supporting | Notification Service | Java 21 / Spring Boot (Kafka consumer) | Notification Store: MongoDB (optional) | |
| Supporting | Document Service | Java 21 / Spring Boot | | Document Store: S3-compatible, on-prem |
| Supporting | Workflow Service | Flowable BPMN on Spring Boot | Workflow DB: PostgreSQL | |
| Supporting | Reconciliation Service | Java 21 / Spring Batch | Recon DB: PostgreSQL | |
| Supporting | End-of-Day Batch | Java 21 / Spring Batch | Batch Job Repository: PostgreSQL | |
| Supporting | General Ledger Service | Java 21 / Spring Boot | GL DB: PostgreSQL | |
| Data & Analytics | Warehouse Ingestion Service | Java 21 / Spring Boot (Kafka consumer) | Analytics Warehouse: ClickHouse | Raw Event Archive: MinIO, Parquet, Object Lock |
| Data & Analytics | Transformation & Orchestration | dbt Core + Apache Airflow | PostgreSQL (metadata) | |
| Platform | Payment Switch Adapter (ACL) | Java 21 / Spring Boot, ISO 20022, SWIFT MT/MX | | |
| Platform | Card Switch Adapter (ACL) (PCI cardholder data environment) | Java 21 / jPOS, ISO 8583 | Card Switch DB: PostgreSQL, stand-in decisions | |
| Platform | Legacy Core Adapter (ACL) | Java 21 / Spring Boot | | |

## Event bus and integration

| Component | Technology | Role |
|---|---|---|
| **Event Bus** | Apache Kafka (KRaft), 3+ brokers, mirrored to DR with MirrorMaker 2 | Domain events from each service's outbox; consumers include fraud, audit, GL, reconciliation, notifications and the warehouse |
| Schema Registry | Apicurio Registry | Event contracts (Avro) checked by producers and consumers |
| SWIFT Messaging Interface | SWIFT Alliance Access + Gateway | Cross-border messages, in the SWIFT secure zone |

## Front-ends and edge

| Component | Technology | Role |
|---|---|---|
| Mobile Banking App | Kotlin (Android) / Swift (iOS) | Customer channel |
| Internet Banking Web App | TypeScript / Angular SPA | Customer channel |
| Back-office Portal | TypeScript / Angular SPA | Staff channel, corporate network only |
| BI & MIS Portal | Apache Superset, on-prem | Dashboards for analysts on pseudonymised data |
| Content Delivery Network (external) | e.g. Akamai / Cloudflare, or an Egyptian ISP CDN | Static, content-hashed web assets only (ADR-0012) |
| Static Asset Origin | NGINX + S3-compatible object storage, on-prem | Web app releases; CDN origin, reachable only through the WAF |
| WAF & Anti-DDoS | WAF appliance (e.g. F5) + ISP scrubbing | The only internet-facing bank component |
| API Gateway | Kong Gateway | Token validation, routing |
| Identity & Access Management | Keycloak (OIDC / OAuth 2.1) | IAM DB: PostgreSQL; Session Cache: Redis |

## Platform and security infrastructure

| Component | Technology | Role |
|---|---|---|
| HSM Cluster | Thales payShield + Luna | PIN, card and MAC keys; root keys |
| Secrets & Certificate Manager | HashiCorp Vault | Short-lived credentials, internal certificate authority |
| Privileged Access Management | PAM suite (e.g. CyberArk) | Admin access with session recording |
| SIEM | e.g. QRadar / Splunk ES, on-prem | Security event monitoring |
| Database Activity Monitoring | e.g. Guardium / Imperva | Watches database access |
| Observability Stack | OpenTelemetry, Prometheus, Grafana, Loki, Tempo | Metrics, logs and traces |
| Cyber Recovery Vault | Immutable backup platform, isolated network | Ransomware-proof backups |
| Data Catalog & Lineage | OpenMetadata (optional) | Data owners, PII labels, lineage |

## Data stores by engine

| Engine | Count | Used by |
|---|---|---|
| PostgreSQL | 18 | Every transactional service (Customer has a sharded DB plus a directory DB), card stand-in, plus IAM |
| S3-compatible object storage | 5 | KYC documents, generated documents, audit WORM archive, raw event archive, static web assets |
| Redis (cache only) | 3 | IAM sessions, card limits, fraud features |
| ClickHouse | 1 | Analytics warehouse |
| OpenSearch | 1 | Audit search index |
| MongoDB (optional) | 1 | Notification store |
| Neo4j (optional) | 1 | AML relationship graph |

## Open decisions (ADR-0011)

- **Rule 4 exception:** should Regulatory Reporting and the BI portal read the ClickHouse warehouse directly, or
  through a small export service owned by Data & Analytics?
- **CLAUDE.md:** it still lists five domains and has no entry for the new warehouse databases.
