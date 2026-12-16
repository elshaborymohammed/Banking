# ADR-0004: Synchronous replication of the Ledger database to the DR site

- Status: Proposed
- Date: 2026-12-10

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
