# ADR-0004: Synchronous replication of the Ledger database to the DR site

- Status: Proposed
- Date: 2026-12-10
- Amended: 2026-12-31 (Payments database, see the end)

## Context
The Ledger is the only record of money. Losing committed postings in a site failure is not acceptable.
Both data centres must be in Egypt.

## Decision
- Ledger database: PostgreSQL **synchronous** streaming replication to the DR site (RPO 0).
- Other service databases: asynchronous replication (RPO in seconds), reconciled from Ledger events after failover.
- Kafka: MirrorMaker 2 mirrors topics and consumer offsets.
- DR runs warm standby: application cluster scaled down; failover is a manual decision.

## Consequences
- Every posting waits for the DR round trip. The sites need low-latency links, and a latency budget must be agreed.
- If the DR link fails, the Ledger must be able to drop to async (with an alert) or stop. This is a business decision.
- The RTO target and the failover runbook are still open.

## Amendment, 2026-12-31: Payments fails over without paying twice

**Problem.** The Payments database was replicated asynchronously while the Ledger was synchronous. After a site failure, the
last payment orders and idempotency keys could be missing at DR. A retry from the customer
would then look like a new payment, and the bank could pay twice.

**Decision.**
1. The Payments database is also replicated **synchronously** (RPO 0). PostgreSQL sets this per transaction, so only the steps that
   matter must wait for DR: accepting the payment, and recording that it is about to be sent.
2. As a second guard, the payment ID, the Ledger keys and the switch message ID are all **derived from the customer and the
   Idempotency-Key**. A retry produces the same keys, so the Ledger and the switch recognise it.
3. After failover, Payments asks the switch for the status of every unfinished payment **before** sending anything again.

**Consequences.**
- Accepting and sending a payment each add one round trip to DR. Include this in the latency budget.
- Kafka is mirrored asynchronously. An outbox row can be marked as sent at DR while its event never arrived there. After
  failover, each service publishes its recent outbox rows again; consumers already drop duplicates by `event_id`. Add this
  to the failover runbook, which is still open.
