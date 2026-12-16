# ADR-0002: PostgreSQL as the durable store for Fraud & AML cases

- Status: Proposed
- Date: 2026-12-10

## Context
The database table in `CLAUDE.md` gives Fraud / AML "Redis + Neo4j (optional)". The same file says
Redis is a cache and never the source of truth. Alerts, cases, analyst decisions and STR filings are
regulatory records and must survive a Redis loss.

## Decision
Add `Fraud & AML Case Database [PostgreSQL]`. Redis keeps only rebuildable features (velocity
counters, behavioural features) that can be replayed from Kafka. Neo4j stays optional for network analysis.

## Consequences
- One more database in the Fraud & AML service. It follows the default engine, so no new skills are needed.
- The feature store can be flushed and rebuilt without losing case history.
- If an AML vendor is bought, its own case store replaces this one behind an ACL.
