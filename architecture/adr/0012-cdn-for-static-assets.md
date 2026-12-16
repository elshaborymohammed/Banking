# ADR-0012: CDN for static web assets only

- Status: Proposed
- Date: 2026-12-13
- Views: `edgeDelivery`, `securityEdge`, `index`

## Context
The internet banking web app is a single-page app. Its JavaScript and CSS bundles, fonts and images are downloaded on
every new version and first visit. Serving them from the two Egyptian data centres puts that load on the WAF and the
bank's internet links, and slows first load for customers on mobile networks. A CDN fixes this. But a CDN that carries
banking traffic would:
- terminate TLS outside the bank, possibly outside Egypt, so customer data would leave the country (A3, CBE rules);
- become a place where attackers could inject code into the banking app (a Magecart-style supply-chain attack).

## Decision
1. **Static, public, content-hashed assets only.** The CDN serves JS and CSS bundles, fonts and images whose file
   names contain a content hash (`app.3f9a1c.js`). They contain no customer data and are cached as immutable.
2. **Everything else bypasses the CDN.** `index.html`, the OIDC login flow and every API call go straight to the bank
   through the WAF. No cookie, token or personal data is ever sent to the CDN domain, which is separate from the
   API and login domains.
3. **The bank stays in control of the code.** `index.html` is served by the bank. It references each bundle with a
   **Subresource Integrity** hash and a strict **Content Security Policy**. The browser refuses any bundle the CDN
   alters.
4. **Locked-down origin.** The Static Asset Origin (NGINX + on-prem object storage) sits in the DMZ behind the WAF. It
   accepts origin fetches only from the CDN's IP ranges with a secret origin header, which is rotated through Vault.
5. **The mobile app** uses the CDN only for images and public content. Its API calls are unchanged: certificate
   pinning, through the WAF.
6. **Operations.** CDN admin access goes through PAM with MFA. CDN configuration changes and edge logs go to the SIEM.
   Releases upload new hashed files and never overwrite old ones, so a rollback is just pointing `index.html` back.

## Alternatives
- **No CDN:** the simplest option and fully on-prem. It is fine at launch. Revisit when bandwidth or first-load time
  becomes a problem.
- **The CDN in front of everything, including APIs (CDN as WAF):** better DDoS absorption at the edge, but TLS and
  customer data terminate at the CDN. It needs explicit CBE approval and a CDN with points of presence in Egypt.
  Rejected for now.
- **An Egyptian ISP CDN instead of a global one:** keeps even static traffic in Egypt and may suit CBE better, but has
  fewer features and less DDoS capacity. It is a valid choice within this decision; vendor selection is open.

## Consequences
- The only internet-facing bank component is still the WAF (S1). The CDN is an external provider, so it needs
  third-party risk assessment and possibly CBE outsourcing notification.
- The build pipeline must produce content-hashed file names and SRI hashes, and `index.html` must never be cached at
  the CDN.
- If the CDN fails, the web app cannot load its bundles. Mitigation: a DNS switch to serve assets from the origin
  through the WAF (a degraded mode). API traffic is unaffected.
- Open: CDN vendor (global or Egyptian ISP), and whether CBE requires notification for this use.
