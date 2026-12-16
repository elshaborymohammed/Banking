# CLAUDE.md: Banking System Architecture

## Role and goal
I am a solution architect designing a banking system (target market: Egypt, regulator: CBE). Help me design, document and review the architecture. Do not generate application code unless I ask.

## Diagram rule
- Draw ALL architecture diagrams using C4 (Context, Container, Component, Code).
- Prefer LikeC4 DSL files (`.c4`) in `/architecture`. If LikeC4 is unavailable, use Mermaid C4 syntax.
- Every element is labelled with its type and technology, e.g. `[Container: PostgreSQL]`.
- One level per diagram. Do not mix levels. Keep each view to about 8 elements and split by domain when larger.

## Domain model (each is a DDD bounded context)
- Channels and edge: mobile/web apps, backoffice portal, API gateway, IAM
- Core: Customer and KYC, Accounts, Ledger, Payments, Cards, Lending, Product catalog
- Risk and compliance: Fraud and AML, limits engine, audit trail, regulatory reporting
- Supporting: Notifications, documents, workflow, reconciliation, end-of-day batch, GL
- Platform: Kafka event bus, outbox, sagas, anti-corruption layers, observability, HSM, DR

## Architecture rules
1. Only the Ledger changes money. It is double-entry, append-only and immutable.
2. Every money operation is idempotent (idempotency key, stored in the service database).
3. Strong consistency inside the Ledger. Eventual consistency everywhere else, via events.
4. Database per service. No cross-service database access.
5. Publish events with the transactional outbox pattern. Use sagas for multi-service flows.
6. Fraud checks and limits run synchronously before posting. Fraud analytics consumes events.
7. Wrap external switches and legacy core systems in anti-corruption layers.

## Database choices
| Service | Database | Reason |
|---|---|---|
| Ledger | PostgreSQL (or Oracle), serializable or row locks; evaluate TigerBeetle at very high TPS | ACID, append-only |
| Accounts, Payments, Lending | PostgreSQL | Transactional state, outbox, idempotency |
| IAM | PostgreSQL + Redis | Identities, sessions |
| Customer / KYC | PostgreSQL + object storage | Records, ID documents |
| Cards | PostgreSQL + Redis | Records, fast limit cache |
| Fraud / AML | Redis + Neo4j (optional) | Features, relationship graph |
| Notifications | MongoDB (optional) | Templates, delivery logs |
| Reporting | ClickHouse | Columnar analytics |
| Audit trail | OpenSearch + WORM storage | Search, immutable archive |

Default to PostgreSQL. Add another engine only when the access pattern requires it. Redis is a cache and never the source of truth. Check data residency and CBE rules before using cloud storage.

## How to respond
- Give the C4 diagram first, then short notes on trade-offs.
- State assumptions explicitly and flag where a choice depends on retail vs corporate vs core modernization.
- Record significant decisions as ADRs in `/architecture/adr`.

## Open questions
- Scope: retail digital bank, corporate banking, or core modernization?
- Build vs buy for each domain.
