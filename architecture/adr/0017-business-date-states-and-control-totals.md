# ADR-0017: Close the business date in three states, with control totals

- Status: Proposed
- Date: 2026-12-31
- Amends: ADR-0011 (decision 6)
- Views: `endOfDay` (dynamic), `eodComponents`, `glComponents`, `supportingOps`, `dataIngestion`

## Context
The end-of-day flow could not work as drawn:
- The date was closed **before** interest and fees were posted, so those postings had no valid date.
- The interest job had no source for balances, rates or the list of accounts.
- Nothing triggered the GL close, and the GL could not know whether every posting had arrived.
- The Ledger published `PostingReversed`, but the GL and Reconciliation did not receive it.

## Decision
1. The Ledger owns the business date, which has **three states**:

   | State | Customer postings | End-of-day and loan servicing |
   |---|---|---|
   | `OPEN` | Post to D | Post to D |
   | `CUT_OFF` | Post to D+1 | Post to D |
   | `CLOSED` | Post to D+1 | Rejected for D |

   Each change of state first waits for postings on D that are already in progress. Otherwise one could commit after
   the balances were read, or after the control totals were recorded.

2. **Order of the run:** cut-off, interest and fees, loan billing, close, statements. If a step fails, D stays at `CUT_OFF`
   and the run resumes from its checkpoint. Customers are not affected.
3. The interest job reads accounts and product versions from Accounts, rates from the Product Catalog, and balances from the Ledger.
   It asks for the balance **as of D**. Customers already post to D+1 during the run, so the current balance would include
   D+1 money and give the wrong interest.
4. **One event per journal entry:** `PostingCommitted` for a normal entry or `PostingReversed` for a reversing one, never
   both. Every accounting consumer reads both types.
5. The **Ledger publishes `BusinessDateClosed`** through its outbox, with **control totals** for D: number of entries, total debits
   and total credits. The End-of-Day Batch no longer publishes it.
6. The **GL closes D only when its own totals match** the control totals. It then checks the trial balance and publishes `GlDayClosed`.
   If they do not match in time, it alerts operations.
7. The warehouse tie-out uses the same control totals. This is the stronger control that ADR-0011 asked for: it also catches
   events lost before they reached both the GL and the warehouse.

## Alternatives
- **Two states (open, closed), with interest posted to D+1:** simpler, but daily interest would land on the wrong date and
  month-end results would be wrong.
- **Stop customer postings during the run:** the traditional approach. Not acceptable with 24x7 instant payments.
- **The GL closes after a fixed delay:** simple, but a slow or lost event gives a wrong trial balance without anyone noticing.

## Consequences
- Two dates can accept postings at the same time. Every posting must carry its business date, and the Ledger must check that the
  caller may use it.
- The run has a deadline: D must close before the cut-off of D+1. Measure the length of the interest run early.
- Late items, such as card clearing for D that arrives after the close, post to the open date with their original value date.
