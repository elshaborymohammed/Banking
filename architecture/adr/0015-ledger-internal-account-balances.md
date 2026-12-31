# ADR-0015: Do not lock internal account balances while posting

- Status: Proposed
- Date: 2026-12-31
- Views: `ledgerComponents`, `ledgerSupportComponents`

## Context
The Ledger updated every account balance inside the posting transaction, with a row lock per account. That is right for
customer accounts, because the balance decides whether the posting is allowed, and one customer posts rarely.

It fails for internal accounts. Every outbound InstaPay transfer credits the same IPN settlement account, so all of them
queue for one row. The lock is held until the commit finishes, and the commit waits for the DR site (ADR-0004):

```
max postings per second on one account ≈ 1 / commit time
5 ms commit  → about 200 per second
10 ms commit → about 100 per second
```

More servers do not help. Fee, suspense and card settlement accounts have the same problem.

## Decision
1. Each ledger account has a **balance mode**, set when it is opened:
   - `LOCKED` for customer accounts: the snapshot is updated in the posting transaction, under a row lock, as before.
   - `ROLLED_UP` for internal accounts: settlement, fees and suspense.
2. For a `ROLLED_UP` account, the journal legs are still written in the **same transaction** as the customer leg. Only
   the balance snapshot is left out. Debits always equal credits, so rules 1 and 3 still hold.
3. The **Internal Balance Roll-up** adds new postings to the snapshot every few seconds. It only includes postings older
   than the oldest open transaction, so it cannot skip one that commits late.
4. A balance query returns **last roll-up + later postings** in one read, so it is always exact.

## Alternatives
- **Split each hot account into N sub-accounts:** simple, and multiplies the limit by N. But the limit remains, N must be
  tuned, and every report must add up the parts. This is the fallback if the roll-up proves hard to operate.
- **Batch many transfers into one posting:** good throughput, but the customer waits for the batch and one failure affects the others.
- **TigerBeetle:** built for this case, and CLAUDE.md allows evaluating it at very high TPS. It is a new engine on the money
  path, so measure PostgreSQL with this change first.

## Consequences
- An internal account cannot refuse a posting because of its balance. That is acceptable for these accounts. The bank's real
  liquidity at the CBE needs its own monitoring, which is not in this model yet.
- Reading an internal balance costs a little more: it adds up a few seconds of postings.
- Customer accounts with very high volume, such as large merchants, would still be hot. Review this if corporate banking comes into scope.
- Load-test the settlement account specifically, with the DR link in place. The TPS target is still open.
