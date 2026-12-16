# Banking Platform: estimation method and the math behind it

How to size each container, turn sizes into effort, headcount, schedule and budget, and how much the numbers can be
trusted. Written 2026-12-13.

> **Status of the numbers.** The *structure* (weighted counts × multipliers + baseline, PERT ranges, correlated
> variance, the COCOMO II schedule rule) is standard. The *values* (item weights, complexity factors, rates) are
> starting assumptions. Replace them with your team's measured data after 2–3 sprints (§8).

## Contents
1. [Sizing a container](#1-sizing-a-container)
2. [Base size: a weighted sum](#2-base-size-a-weighted-sum)
3. [Complexity factors: multipliers](#3-complexity-factors-multipliers)
4. [Fixed baseline: an intercept](#4-fixed-baseline-an-intercept)
5. [Uncertainty: three-point (PERT) estimates](#5-uncertainty-three-point-pert-estimates)
6. [Headcount and schedule](#6-headcount-and-schedule)
7. [Budget](#7-budget)
8. [Calibration](#8-calibration)
9. [Worked examples](#9-worked-examples)

---

## 1. Sizing a container

```
Size (person-days) = Σ (count of each item × base effort)
                     × complexity factors (from tags and non-functional requirements)
                     + fixed baseline per service
Size (PM)          = person-days ÷ 20
Final              = (Optimistic + 4 × Likely + Pessimistic) ÷ 6
```

### Items to count and their base effort

| Item | Where to count it | Base effort (person-days) |
|---|---|---|
| API operation, simple (read, CRUD) | Incoming relationships and component descriptions | 5 |
| API operation, complex (money, saga, idempotent) | Same, for `#money` containers | 10 |
| Event published / consumed | Kafka relationships. Count **event types**: "Publishes AccountOpened, AccountStatusChanged" is 2 | 3 / 3 |
| Entity / table | Database description | 4 |
| Business rule | Domain rules: limits, interest, fees, value dating… | 5–8 |
| Batch job | End-of-day, sealing, reconciliation runs | 12 |
| Simple external integration (REST vendor: SMS, eKYC) | Relationships to external systems | 10 |
| Certified integration (InstaPay, ISO 8583, SWIFT, CBE portal) | ACL relationships | 40–60 |
| UI screen, simple / complex (apps and portals only) | Screen list from UX | 4 / 10 |

A relationship line in the model can carry several events or operations, so counts taken from the model are lower
bounds. The best input is a short capability list per container: operations, events, entities, rules.

## 2. Base size: a weighted sum

```
Base = Σᵢ nᵢ × wᵢ
nᵢ = count of item type i
wᵢ = effort per item (person-days)
```

- **Assumption:** effort grows roughly in proportion to the number of things built. Function points and COSMIC use
  the same idea: count functional units and give each a weight.
- **Evidence:** the weights in §1 are heuristics. Real weights come from history: effort spent ÷ items delivered,
  per item type.

## 3. Complexity factors: multipliers

```
Adjusted = Base × Π fⱼ
```

| Driver | Factor | Why it costs more |
|---|---|---|
| `#money` | ×1.4 | Idempotency, reversals, reconciliation, audit evidence |
| `#pci` | ×1.5 | Cardholder data controls, segmentation, QSA evidence |
| `#regulatory` | ×1.2 | Exact formats, sign-off, retention |
| `#pii` | ×1.15 | Encryption, masking, consent |
| Strong consistency or high throughput (Ledger, Limits) | ×1.2 | Locking, performance tuning |
| Technology new to the team | ×1.2 | Learning curve |

- **Why multiply rather than add:** risks compound. Money handling makes every operation harder, and so does high
  throughput; both together cost more than the two separately.
- **Origin:** COCOMO II (Boehm) uses the same structure, with 17 effort multipliers. COCOMO's values were fitted by
  regression on real projects; the values above are judgment calls.
- **Caution:** stacking many factors inflates quickly. Five factors of 1.2 already give ×2.5, so keep them few and
  distinct.

## 4. Fixed baseline: an intercept

```
Size = Adjusted + b
b = 40 days per service (≈ 20 once the platform team ships a service template)
  + 60 days for critical services (Ledger, Payments, Cards): performance, DR failover and chaos testing
```

Some work happens once per service regardless of size: setup, CI/CD, outbox wiring, observability, hardening,
integration tests. In regression terms, b is the intercept: a service with zero features still costs b.

## 5. Uncertainty: three-point (PERT) estimates

Each estimate is a range, modelled as a Beta distribution:

```
Mean  μ = (O + 4L + P) / 6
Std   σ = (P − O) / 6
```

The mean sits above the most likely value because software overruns more than it underruns: the pessimistic tail
is longer.

### Adding up the project

```
μ_total = Σ μᵢ
σ_total = √(Σ σᵢ²)                       only if containers are independent
P80     = μ_total + 0.84 × σ_total       (normal approximation, central limit theorem)
```

- **The catch:** with about 30 containers each at σ ≈ 20% of its mean, independence gives σ_total of only about
  **4%** of the total, because errors partly cancel out.
- **In reality errors move together:** the same platform, team, regulator and integrations affect every service.
  With correlated errors σ_total approaches Σ σᵢ, about **15–25%** of the total.
- **That is where the 20–30% contingency comes from:** it is roughly the P80 buffer under realistic correlation.

## 6. Headcount and schedule

### Simple version
```
Average headcount = Total effort / Duration
Peak headcount   ≈ 1.2 × average             (ramp-up and ramp-down)
```

### COCOMO II schedule equation
```
TDEV = 3.67 × PM^F
F    = 0.28 + 0.2 × (E − 0.91)   ≈ 0.32 for a typical project (E ≈ 1.10)
```

- **Compression limit:** a schedule can be compressed to about **75% of nominal**, at about ×1.43 effort. Below
  that, the model treats it as not achievable by adding people.
- **Calibration caveat:** COCOMO was calibrated mostly on single, more sequential projects. Independent domain teams
  working in parallel can beat it, so read it as a warning, not a hard limit.

| Scope | Effort | Nominal schedule | Compressed (75%) |
|---|---|---|---|
| Full scope | ≈ 920 PM | 3.67 × 920^0.32 ≈ **32 months** | **≈ 24 months**, ≈ 1,300 PM |
| MVP | ≈ 450 PM | ≈ 26 months | **≈ 19 months** |

**Consequence:** 18 months for the full scope is a stretch target, not a plan. Plan about 24 months for everything,
or an MVP in about 18–20 months.

### Team size (Brooks's law)
```
Communication paths = n(n − 1) / 2
  8 people  →    28 paths
 50 people  → 1,225 paths
```

Teams of 8 or fewer, one per bounded context, keep most communication inside a team. The architecture keeps the
coordination load small.

## 7. Budget

```
Budget = (Σ PMᵢ × rateᵢ + fixed costs) × (1 + c)
rateᵢ  = blended or per-role monthly cost
fixed  = infrastructure, licences, appliances, audits
c      ≈ 0.84 × σ_total / μ_total    (≈ 0.2–0.3 with correlated risk, §5)
```

Rates are placeholders until replaced with HR figures or vendor quotes.

## 8. Calibration

```
k                = actual effort spent / estimated effort for delivered items
Effort_remaining = k × estimated effort for the remaining items
```

- If k = 1.3, every remaining estimate grows by 30%.
- With enough history, fit the weights wᵢ and factors fⱼ by regression on delivered work, which is how COCOMO and
  function-point weights were made.
- Re-estimate after each phase.

---

## 9. Worked examples

### Ledger Service (critical, `#money`)

| Item | Count | × effort | Days |
|---|---|---|---|
| Complex API operations: PostTransaction, PlaceHold, CaptureHold, Reverse | 4 | 10 | 40 |
| Simple API operations: OpenAccount, GetBalance, GetStatement, ReleaseHold | 4 | 5 | 20 |
| Events published: PostingCommitted, PostingReversed, LedgerBlockSealed | 3 | 3 | 9 |
| Entities: journal entry, posting, account, balance snapshot, hold, idempotency key, outbox, seal | 8 | 4 | 32 |
| Rules: double-entry balance, business date, value dating, available balance, lock ordering, multi-currency | 6 | 8 | 48 |
| Batch jobs: daily seal + verification, snapshot compaction | 2 | 12 | 24 |
| Integration: HSM signing (PKCS#11) | 1 | 20 | 20 |
| **Base** | | | **193** |
| × `#money` 1.4 × strong consistency 1.2 = ×1.68 | | | 324 |
| + baseline 40 + critical-service testing 60 | | | **424 days ≈ 21 PM** |

Three-point: O = 16, L = 21, P = 36 PM

```
μ = (16 + 4×21 + 36) / 6 = 136 / 6 ≈ 22.7 PM
σ = (36 − 16) / 6 ≈ 3.3 PM
```

### Notification Service (small, `#pii`)

| Item | Count | × effort | Days |
|---|---|---|---|
| Event types consumed: PaymentCompleted, AuthorizationDecided, InstalmentDue | 3 | 3 | 9 |
| Entities: template, delivery log, consent | 3 | 4 | 12 |
| Rules: channel routing, Arabic/English templates, consent check, retry | 4 | 5 | 20 |
| Simple integrations: SMS aggregator, push (FCM/APNs), email relay | 3 | 10 | 30 |
| **Base** | | | **71** |
| × `#pii` 1.15 | | | 82 |
| + baseline 40 | | | **122 days ≈ 6 PM** |

### From containers to the project

| Step | Formula | Value |
|---|---|---|
| Development effort | Σ container sizes | ≈ 490 PM |
| Total effort | × 1.63 (QA 25%, BA/UX 15%, tech leads 10%, delivery 8%, security 5%) + platform team (7 × 18) | ≈ 920 PM |
| Average headcount at 18 months | 920 / 18 | ≈ 51 (peak ≈ 60) |
| Average headcount at 24 months | 920 / 24 | ≈ 38 (peak ≈ 45) |
| COCOMO nominal schedule | 3.67 × 920^0.32 | ≈ 32 months |

Container sizes in the ≈ 490 PM total are first-pass T-shirt sizes; this method refines them (the Ledger moved from
30 to ≈ 23 PM). Assumptions: retail scope, every domain built in-house as drawn in the model, one team per bounded
context.
