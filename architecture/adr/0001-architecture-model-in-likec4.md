# ADR-0001: Keep the architecture as a single LikeC4 model

- Status: Proposed
- Date: 2026-12-10

## Context
`CLAUDE.md` requires C4 diagrams, one level per view, about 8 elements per view, split by domain.
Hand-drawn diagrams drift apart as the design changes.

## Decision
Describe the system once as a LikeC4 model in `/architecture` and derive every diagram as a view.
- Five DDD domains are `domain` elements (dashed boundaries) inside the `bank` system.
- Relationships are declared at the lowest known level (component or container) and aggregated upward by LikeC4.
- Each element's `technology` holds its C4 type and technology, e.g. `[Container: PostgreSQL]`.
- `likec4 validate` runs in CI.

## Consequences
- Renaming or moving an element updates every view.
- Domain boundaries are a grouping, not a C4 level, so the domain map is labelled as an L2 overview.
- Views need explicit `exclude` rules to hide edges between neighbours that belong to other views.
