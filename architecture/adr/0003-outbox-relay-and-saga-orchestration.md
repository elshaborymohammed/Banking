# ADR-0003: Outbox relay per service; payment sagas orchestrated inside Payments

- Status: Proposed
- Date: 2026-12-10

## Context
Rule 5 requires the transactional outbox and sagas. Two implementation questions:
1. Who moves outbox rows to Kafka: a relay inside each service, or shared Debezium CDC?
2. Where does saga state live: in the owning service, or in a central engine (Temporal, Camunda)?

## Decision
1. Each service runs its own **polling outbox relay** component that reads its own outbox table.
2. The **Payments service orchestrates its saga** as a state machine persisted in the Payments
   database, in the same transaction as its outbox rows. Flowable handles only human tasks
   (KYC review, credit approval, maker-checker, recon breaks).

## Alternatives
- **Debezium CDC:** lower latency, no polling load, but a shared component reads every service's
  database. That conflicts with rule 4 and adds a critical platform dependency.
- **Temporal / central orchestrator:** good tooling for long flows, but puts a new cluster on the money path.

## Consequences
- Polling adds about 100 to 500 ms of event latency. That is acceptable for downstream consumers; the money path is synchronous.
- Every service needs the same outbox library. Provide it as a shared internal library, not a shared service.
- Revisit Debezium if polling load on the Ledger database becomes significant.
