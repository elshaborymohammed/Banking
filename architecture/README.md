# Banking Platform: architecture model (LikeC4)

C4 model of the retail digital banking platform (Egypt, regulated by CBE), written in the
[LikeC4](https://likec4.dev) DSL. One model, many views: elements and relationships are
declared once and every diagram is derived from them.

## Preview and validate

### Gradle (recommended; needs only a JDK)

This folder is the Gradle module `:architecture` of the root build (`/settings.gradle.kts`). The module
downloads a pinned Node.js (version in `/gradle/libs.versions.toml`) into the root `.gradle/` and
installs LikeC4 (version pinned in this folder's `package.json`) into `node_modules/`. Run from the
repository root:

```bash
./gradlew :architecture:tasks --group likec4   # list the LikeC4 tasks
./gradlew :architecture:likec4Validate   # check the model; also runs on ./gradlew check, fails the build on errors
./gradlew :architecture:likec4Start      # live preview on http://localhost:5173 (Ctrl+C to stop)
./gradlew :architecture:likec4Build      # static diagram site in architecture/build/likec4-site; also on ./gradlew assemble
./gradlew :architecture:likec4Format     # format all .c4 files in place
./gradlew :architecture:likec4Catalog    # regenerate CATALOG.md (tables of views, elements, relationships)
./gradlew :architecture:likec4Doc        # refresh the diagrams embedded in C4.md

LAUNCH_EDITOR=idea ./gradlew :architecture:likec4Start     # IntelliJ
LAUNCH_EDITOR=code ./gradlew :architecture:likec4Start     # VS Code
```

The short form (`./gradlew likec4Validate`) works too while only this module defines these tasks.
In IntelliJ they appear in the Gradle tool window under **banking → architecture → Tasks → likec4**
(click *Reload All Gradle Projects* after pulling build changes).

### IntelliJ IDEA plugin

Install **LikeC4** (vendor likec4.dev, plugin id `likec4.plugin`, v1.3.0+, IntelliJ 2026.1.4 or later) from
*Settings → Plugins → Marketplace*. Do not use *Install Plugin from Disk* with the VS Code `.vsix`;
IntelliJ rejects it with "Failed to load the plugin descriptor".

The plugin starts its language server with `npx --yes @likec4/lsp --stdio`, so it needs **Node.js with
`npx` on your PATH** (the Node.js that Gradle downloads is private to the build and is not on PATH).
Without it the plugin shows "Node.js not found". Optional: `npm install -g @likec4/lsp` pre-installs the server.

The plugin gives highlighting, completion, validation and navigation. For diagrams, run `./gradlew :architecture:likec4Start`.

### Without Gradle or Node

`tools/likec4.sh` runs the same pinned CLI with `npx` or, failing that, Deno
(`tools/likec4.sh validate`, `tools/likec4.sh start`). Fallback editor support without Node: install
the **LSP4IJ** plugin and add a language server with command
`<absolute path>/architecture/tools/likec4.sh lsp --stdio`, mapped to `*.c4`.

## Layout

```
architecture/                 Gradle module :architecture
├── build.gradle.kts          LikeC4 tasks (validate, start, build, format, catalog)
├── package.json              pinned LikeC4 version (npm)
├── specification.c4          element kinds, tags, relationship kinds
├── model/
│   ├── actors.c4             people + external systems (CBE, IPN/InstaPay, EG-ACH, RTGS, SWIFT, Meeza, Visa/MC, card bureau, I-Score, eKYC, SMS, legacy core)
│   ├── bank.c4               the Banking Platform system + 6 domain boundaries
│   ├── deployment.c4         production + DR nodes, network zones, customer shards, analytics tier
│   ├── domains/              containers and relationships, one file per bounded context
│   │   ├── channels.c4  core.c4  risk.c4  supporting.c4  platform.c4  data.c4
│   │   └── platform-security.c4   shared security services: Vault, SIEM, PAM, DAM, recovery vault
│   └── components/           Level 3 detail: one file per microservice, one folder per domain
│       ├── core/             customer, product, accounts, ledger, payments, cards, card-vault, lending
│       ├── risk/             fraud, limits, audit, regulatory-reporting
│       ├── supporting/       notification, document, workflow, reconciliation, eod-batch, general-ledger
│       ├── platform/         payment-switch-adapter, card-switch-adapter, legacy-core-adapter
│       └── data/             warehouse-ingestion, transformation
├── views/
│   ├── context.c4            L1 context
│   ├── containers/           L2 container views, one file per domain: overview, channels, core, risk, supporting, platform, data
│   ├── components/           L3 component views, one file per domain: core, risk, supporting, platform, data
│   ├── dynamic.c4            InstaPay transfer, card authorization, end of day, onboarding
│   ├── deployment.c4         deployment views
│   └── security.c4           security views
├── tools/likec4.sh           pinned LikeC4 CLI launcher (Node or Deno)
├── tools/catalog.mjs         generates CATALOG.md from the model
├── doc/
│   ├── C4.md                 C4 architecture document (narrative + diagrams generated by likec4Doc)
│   ├── SECURITY.md           security architecture: trust zones, threat model, controls, roadmap
│   ├── COMPONENTS.md         component inventory: services, databases, event bus, platform (hand-written summary)
│   ├── ESTIMATION.md         sizing method and the math: effort, headcount, schedule, budget
│   └── CATALOG.md            generated by likec4Catalog: tables: views, people, external systems, containers, components, relationships
└── adr/                      architecture decision records
```

## Views

Full tables of every element and relationship: [CATALOG.md](doc/CATALOG.md) (generated, do not edit).
The whole architecture as one document, level by level with embedded diagrams: [C4.md](doc/C4.md).
Security architecture, threat model and controls: [SECURITY.md](doc/SECURITY.md).


| View id | Level | Shows |
|---|---|---|
| `index` | L1 Context | Customers, staff, the platform, 9 external systems (incl. the CDN and the card bureau) |
| `domainMap` | L2 overview | The 6 bounded contexts (incl. Data & Analytics) and aggregated flows between them |
| `allServices` | L2 overview | All 35 services on one page, boxed and coloured by domain, with the direct calls between them (deliberate exception to the ~8-element rule) |
| `fullSystem` | L2 overview | Every container of the platform grouped by domain, with all people and external systems (large poster view; deliberate exception to the ~8-element rule). Event Bus connections are left out |
| `channels` | L2 | Mobile, web, back-office, API gateway, IAM (Keycloak + PostgreSQL + Redis) |
| `backofficeAccess` | L2 | Staff functions behind the internal ingress: workflow, products, limits, cases, audit search, report sign-off |
| `edgeDelivery` | L2 | CDN for static, hashed web assets; index.html, logins and APIs bypass it (ADR-0012) |
| `coreOnboarding` | L2 | Customer & KYC, Product catalog, Accounts |
| `coreMoney` | L2 | Payments and Ledger: the money path (rules R1, R2, R6, R7) |
| `coreCardsLending` | L2 | Cards (ISO 8583 and card cryptography in the ACL, ADR-0014) and Lending (I-Score) |
| `riskRealtime` | L2 | Fraud & AML (incl. login events and STR filing), limits engine |
| `riskOversight` | L2 | Audit trail (OpenSearch + WORM), regulatory reporting from the regulatory mart, identities from Customer (ADR-0016) |
| `dataIngestion` | L2 | Data & Analytics: events to raw archive and ClickHouse, dbt / Airflow, Ledger tie-out (ADR-0011) |
| `dataServing` | L2 | Data & Analytics: BI portal, data catalog, regulatory mart, SSO, SIEM (ADR-0011) |
| `supportingOps` | L2 | Reconciliation, end-of-day batch, GL |
| `supportingEngagement` | L2 | Notifications, documents, workflow |
| `platform` | L2 | Kafka, schema registry, ACLs, HSM, observability |
| `integrations` | L2 | Each switch and scheme behind its ACL |
| `ledgerComponents` | L3 | Ledger posting path: Posting API, idempotency guard, posting engine, balance projector, business date (ADR-0017) |
| `ledgerSupportComponents` | L3 | Ledger beside the posting path: queries, internal balance roll-up (ADR-0015), integrity sealer, outbox relay |
| `paymentsComponents` | L3 | Payment acceptance: Payment API, idempotency guard, saga, signature verifier (ADR-0008), risk client |
| `paymentsExecutionComponents` | L3 | Payment execution: saga, scheme router, inbound handler, outbox relay |
| `customerComponents` | L3 | Customer onboarding: orchestrator, identity index (blind index), task decisions, KYC documents |
| `customerDataComponents` | L3 | Customer data access: Lookup API (ADR-0016), shard router, per-shard outbox relay (ADR-0005) |
| `productComponents` | L3 | Product Catalog Service: Product Query API, Product Admin API, Product Version Manager, Product Repository, Outbox Relay |
| `accountsComponents` | L3 | Accounts queries: Account API, Account Validation API, Account Servicing API, Coexistence Router, … |
| `accountsLifecycleComponents` | L3 | Accounts opening: Customer Event Consumer, Account Lifecycle Manager, Ledger Client, … |
| `cardsComponents` | L3 | Card authorization and clearing: Authorization & Clearing API, Idempotency Guard, Authorization Engine, … |
| `cardsIssuingComponents` | L3 | Card issuing: Card Management API, Card Issuing & Lifecycle, Outbox Relay |
| `cardVaultComponents` | L3 | Card Tokenization Vault: Token API, Detokenization Policy, Card Number Issuer, Token Engine, Card Production Exporter, … |
| `lendingComponents` | L3 | Loan origination: Loan API, Loan Origination, Credit Decision Engine, Task Decision Consumer, … |
| `lendingServicingComponents` | L3 | Loan servicing: Servicing API, Loan Servicing, Outbox Relay, … |
| `fraudComponents` | L3 | Real-time decisions: Scoring & Screening API, Scoring Engine, Sanctions & PEP Screening, Case Manager |
| `fraudAmlComponents` | L3 | AML and cases: Activity Event Consumer, AML Transaction Monitor, Case Management API, STR Filing Adapter, … |
| `limitsComponents` | L3 | Limits Engine: Limits API, Limit Policy API, Limit Policy Resolver, Reservation Manager, Release Event Consumer, … |
| `auditComponents` | L3 | Audit Trail Service: Audit Event Consumer, Audit Record Builder, Hash Chainer, WORM Archiver, Audit Search API, … |
| `regReportingComponents` | L3 | Regulatory Reporting Service: Report API, Mart Readiness Gate, Report Builder, Sign-off Control, Identity Resolver, … |
| `notificationComponents` | L3 | Notification Service: Notification Event Consumer, Consent & Channel Selector, Template Renderer, Channel Dispatcher, … |
| `documentComponents` | L3 | Document Service: Document API, Document Generator, E-signature Hand-off, Retention Manager, … |
| `workflowComponents` | L3 | Workflow Service: Task API, Assignment & Maker-Checker Policy, Process Engine, Decision Publisher, … |
| `reconComponents` | L3 | Reconciliation Service: Posting Event Consumer, Settlement File Intake, Matching Engine, Break Manager, … |
| `eodComponents` | L3 | End-of-Day Batch: Batch Scheduler, Day-close Orchestrator, Interest & Fee Job, Loan Billing Job, … |
| `glComponents` | L3 | General Ledger Service: Posting Event Consumer, Account Mapping Engine, GL Balance Aggregator, GL Day Close, … |
| `paymentSwitchComponents` | L3 | Payment Switch Adapter (ACL): Payment Command API, InstaPay Adapter, ACH Adapter, RTGS Adapter, … |
| `cardSwitchComponents` | L3 | Card Switch Adapter (ACL): ISO 8583 Endpoint, Card Cryptography Adapter, Message Translator, Stand-in Processor, … |
| `legacyCoreComponents` | L3 | Legacy Core Adapter (ACL): Legacy Account API, Model Translator, Legacy Core Client |
| `ingestComponents` | L3 | Warehouse Ingestion Service: Domain Event Consumer, Schema Validator, Raw Archive Writer, Warehouse Loader |
| `transformComponents` | L3 | Transformation & Orchestration: Daily Run DAG, dbt Project, Tie-out Gate, Mart Publisher, … |
| `instapayTransfer` | Dynamic (L2) | Outbound InstaPay transfer, step by step |
| `cardAuthorization` | Dynamic (L2) | Card authorization: checks inside the CDE, token to Cards, limits, fraud, hold (ADR-0014) |
| `endOfDay` | Dynamic (L2) | Closing a business date: cut-off, jobs, close, GL close, daily warehouse run (ADR-0017) |
| `customerOnboarding` | Dynamic (L3) | Onboarding across shards: reserve identity in directory, create on shard, confirm |
| `production` | Deployment | Primary and DR data centres in Egypt, replication |
| `customerShards` | Deployment | Customer Database: 4 shard clusters (256 buckets) + directory cluster |
| `analyticsTier` | Deployment | Analytics workloads, ClickHouse and MinIO tier, async replication to DR (ADR-0011) |
| `securityEdge` | L2 (Security) | WAF, CDN and static origin, API gateway, IAM with device attestation, payment signature check, SIEM feed (ADR-0008, ADR-0012) |
| `securityOperations` | L2 (Security) | Vault, HSM, PAM, SIEM, SOC (ADR-0006) |
| `securityCde` | L2 (Security) | PCI DSS cardholder data environment: card tokenization vault (ADR-0007) |
| `securityIntegrity` | L2 (Security) | Ledger hash-chain seals, database activity monitoring, cyber recovery vault (ADR-0009, ADR-0010) |
| `recoveryCoverage` | L2 (Security) | What the cyber recovery vault backs up (ADR-0010) |
| `securityZones` | Deployment (Security) | Network trust zones: DMZ, app cluster, CDE, management, HSM, SWIFT zone, analytics zone, recovery vault |

## Conventions

- **View folders.** Each `views '<folder>' { }` block is a folder in the LikeC4 navigator:
  `L2 · Containers` (views/containers/), `L3 · Components` (views/components/), `Dynamic`, `Deployment`, `Security` (views/security.c4). The L1 context view
  `index` stays at the top level as the landing page. View titles inside a folder omit the level prefix;
  a `/` in a title would create a sub-folder (write `\/` for a literal slash).
- **Labels.** Every element's `technology` holds its C4 type and technology, e.g. `[Container: PostgreSQL]`.
- **Domains** (`domain` kind) are DDD bounded contexts drawn as dashed boundaries. They are a
  grouping, not a C4 level; container views show them only as the frame around containers.
- **Relationships** are declared at the lowest level that is known (component where one exists);
  LikeC4 rolls them up to container and context level automatically. Do not redeclare them higher up.
- **Where a relationship is written.** In the file of its source element. Exceptions: event deliveries (`eventBus -> consumer`)
  and links from people or external systems are written with the target; a domain-wide link to the Secrets Manager is in the domain's file.
- **Security** is not a bounded context. A control that belongs to one domain is declared there (WAF and IAM in `channels.c4`,
  card vault in `core.c4`, Ledger seals in `ledger.c4`). Only shared security services are in `platform-security.c4`.
- **Async** relationships (`-[async]->`, dashed amber) are Kafka events published via the transactional outbox.
- **Tags:** `#money` (moves money, must be idempotent), `#pii` (personal / KYC data, Egypt residency),
  `#acl` (anti-corruption layer), `#optional` (engine added only if the access pattern needs it),
  `#regulatory` (feeds CBE reporting or audit).
- **View size.** Target about 8 elements. Most views run 8 to 13 elements. Larger services have two component views,
  split by responsibility. `allServices` and `fullSystem` are large on purpose. A few other views reach 14 or 15 because they show every caller or a whole flow.

## Assumptions

1. **Scope: retail digital bank.** Corporate banking would add corporate users, maker-checker on every
   payment, bulk / file payments, cash management and trade finance. Core modernization would turn the
   Legacy Core ACL into a migration path (strangler fig) instead of a coexistence adapter.
2. **Build, not buy**, is drawn for every domain. Cards (processor), AML (screening vendor) and
   GL are the most likely buy candidates; the ACL pattern would wrap them the same way.
3. **On-prem, two data centres in Egypt.** No public cloud for customer data until data residency and
   CBE cloud rules are confirmed.
4. Technology choices (Java / Spring Boot, Keycloak, Kong, Flowable, Apicurio) are placeholders. The
   database choices follow the table in `/CLAUDE.md`.

## Trade-offs to review

- **Customer database sharding** (ADR-0005): hash on `customer_id` into 256 buckets over 4 PostgreSQL clusters,
  with an unsharded directory for National ID / mobile uniqueness. It costs a saga across two databases at onboarding
  and five clusters to operate. Confirm the customer forecast first: one partitioned PostgreSQL cluster may be enough.
- **Fraud & AML durable store.** `CLAUDE.md` lists Redis + Neo4j for Fraud / AML, but Redis is never the
  source of truth. The model adds a PostgreSQL case database for alerts, cases and STRs (ADR-0002).
- **Outbox relay inside each service** (polling publisher) rather than shared Debezium CDC: keeps
  "no cross-service database access" literal, at the cost of one relay per service (ADR-0003).
- **Saga orchestration inside Payments** (persisted state machine) rather than a central workflow or
  Temporal cluster: one fewer platform dependency on the money path. Flowable is used only for human
  tasks (ADR-0003).
- **Data & Analytics as its own bounded context** (ADR-0011): an event-fed ClickHouse warehouse with a raw Parquet
  archive, dbt marts and a daily Ledger / GL tie-out; consumers read only published marts. It adds about four containers
  and a data team. If only compliance needs the data, keep the warehouse inside Risk & Compliance instead.
- **Internal account balances are rolled up** instead of locked (ADR-0015), so the InstaPay settlement account does not limit
  throughput. In return, an internal account cannot refuse a posting because of its balance.
- **Ledger and Payments replication is synchronous** to the DR site (RPO 0), which adds write latency on every
  posting. Measure it against the TPS target; if it is too slow, the fallback is async replication
  with reconciliation on failover (ADR-0004).
- **Limits and fraud on the synchronous path** add latency and availability coupling. The risk
  client fails closed. Decide per channel whether a degraded mode (e.g. low-value allow-list) is acceptable.
