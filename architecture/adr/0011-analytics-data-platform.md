# ADR-0011: Data & Analytics bounded context with an event-fed warehouse

- Status: Proposed
- Date: 2026-12-12
- Amended by: ADR-0016 (National IDs, STR filing, restricted audit topic) and ADR-0017 (who publishes `BusinessDateClosed`, control totals)
- Views: `dataIngestion`, `dataServing`, `riskOversight`, `analyticsTier`
- Option chosen: B, a separate Data & Analytics context (2026-12-13). Still open: the rule 4 exception in decision 5.

## Context
The ClickHouse warehouse was the private database of the Regulatory Reporting Service in Risk & Compliance. Finance,
risk and management also need reporting (MIS, profitability, portfolio and liquidity analysis). Rule 4 (database per
service) means other teams cannot simply read that database. The model also had gaps:
- The warehouse had no deployment node, DR copy or trust zone.
- Nothing kept raw events beyond Kafka retention, so "rebuild from events" only worked within that retention period.
- Nothing checked that report figures match the Ledger and GL before a return goes to the CBE.

## Decision
1. A new **Data & Analytics** bounded context owns the warehouse. Regulatory Reporting becomes a consumer.
2. **Events only.** The Warehouse Ingestion Service consumes Kafka and validates schemas against the registry. It never
   reads a service database and uses no CDC, which keeps rule 4 and ADR-0003. Loads are idempotent on `event_id`
   (ClickHouse `ReplacingMergeTree`).
3. **Raw event archive.** Every event is also written as Parquet to on-prem S3-compatible object storage (MinIO) with
   Object Lock. The warehouse can be rebuilt by replaying it.
4. **Layers.** Raw (as received), staging (typed, cleaned) and marts (curated, documented). Facts are append-only: Ledger
   corrections arrive as reversal postings, so any business date can be rebuilt.
5. **Marts are the published interface.** Consumers read versioned mart views, never raw or staging tables. A mart is
   a data contract owned by the Data & Analytics team. The regulatory mart's business rules are co-owned with
   compliance. **This is an exception to rule 4** (no cross-service database access): Regulatory Reporting and the BI
   portal read ClickHouse directly. It needs explicit approval; see the alternatives. Regulatory Reporting keeps its own
   PostgreSQL database for report runs, submissions, sign-off and re-submissions.
6. **Daily run and Ledger tie-out.** Airflow starts the dbt run when `BusinessDateClosed` (Ledger, ADR-0017) and
   `GlDayClosed` (GL) have both arrived. A dbt test checks warehouse posting totals per GL account against the GL trial
   balance. On a mismatch it publishes `TieOutFailed`, which blocks report runs and raises a reconciliation break. On
   success it publishes `MartPublished`, and Regulatory Reporting builds the returns for that business date.
   The GL is fed by the same posting events, so on its own this would miss events lost upstream of both. The check
   therefore also uses the Ledger control totals in `BusinessDateClosed` (ADR-0017).
7. **Serving.** The BI & MIS Portal (Superset, on-prem) signs staff in through Keycloak. It uses a read-only role on
   pseudonymised marts. An optional data catalog (OpenMetadata) holds owners, PII classification and lineage.
8. **Security and privacy.**
   - The warehouse receives card tokens only, never PANs. It stays out of PCI DSS scope (ADR-0007).
   - National ID and mobile number are stored hashed or as blind indexes (ADR-0005).
   - ClickHouse row and column policies apply. Query and access logs go to the SIEM.
   - Data stays in Egypt; Law 151/2020 applies.
9. **Deployment and DR.**
   - Workloads run in their own namespace of the application cluster. ClickHouse and MinIO run on a dedicated analytics
     tier, apart from the money path.
   - Replication to DR is asynchronous: RPO 15 minutes or less, RTO a few hours. The raw archive covers anything lost.

## Alternatives
- **A mart read / export API owned by Data & Analytics** (for example a small service serving versioned mart extracts):
  keeps rule 4 literal, at the cost of one more container and less flexible ad-hoc analysis. Choose it if the
  rule 4 exception in decision 5 is not approved.
- **Keep the warehouse inside Risk & Compliance, for regulatory reporting only.** This is the smallest change. Choose
  it if no one outside compliance needs the data. The gaps listed under Context still have to be fixed.
- **Debezium CDC into the warehouse:** fresher data and no event design needed. But it reads every service database,
  which breaks rule 4 and ADR-0003, and couples the warehouse to internal schemas.
- **Each domain serves its own analytics (data mesh):** strong ownership, but too many teams and platforms for a new
  bank. Revisit when the domains have their own data engineers.
- **A lakehouse (Iceberg + Trino/Spark) instead of ClickHouse:** more open formats, but more to operate. The Parquet
  archive keeps this option open.

## Consequences
- About four new containers to operate (ingestion, Airflow, Superset, MinIO) and a team that owns the data.
- Event schemas become a long-term contract. Breaking changes need versioned topics or upcasting in staging.
- Report freshness is daily for regulatory marts (after end of day). Intraday dashboards read raw or staging data and
  carry a "not reconciled" label.
- One ClickHouse cluster serves analytics and regulatory work. Heavy dashboards can slow report builds. Mitigations:
  per-role query quotas, and a separate cluster for the regulatory mart if contention appears.
- Mart size depends on scope. Retail: customer, deposit, card and loan marts. Corporate adds exposure, trade finance
  and cash management. Core modernization adds a migration feed from the legacy core through its ACL.
- Open: CBE retention periods for raw events and marts, and whether MinIO storage meets data-residency rules (A3).
