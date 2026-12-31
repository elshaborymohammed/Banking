# ADR-0013: Angular for the web front-ends

- Status: Proposed
- Date: 2026-12-31
- Views: `channels`, `edgeDelivery`, `securityEdge`

## Context
The platform has two web front-ends: the Internet Banking Web App for customers and the Back-office Portal for staff.
The model named React for both. The architect chose Angular instead.

## Decision
- Both web front-ends are single-page applications in **TypeScript / Angular**.
- The mobile apps stay native (Kotlin and Swift). Superset stays the BI portal.

## Alternatives
- **React:** a smaller core and a large ecosystem, but routing, forms and HTTP are separate library choices to make and maintain.

## Consequences
- Routing, forms, HTTP and internationalisation come from one framework, so both applications share the same structure.
- Angular ships major versions regularly, so upgrades must be planned.
- ADR-0012 still applies: builds need content-hashed file names, Subresource Integrity and a strict Content Security
  Policy. Verify that Angular's styles and scripts work under that policy without `unsafe-inline`.
- Arabic (RTL) and English must both be covered from the first release.
