# ADR-0006: Zero-trust service network, short-lived secrets and privileged access

- Status: Proposed
- Date: 2026-12-10
- Views: `securityOperations`, `securityZones`

## Context
The platform has about 25 services, each with its own database (rule 4), plus Kafka and external adapters.
A flat internal network with long-lived credentials makes one compromised pod or leaked password a
path to every database. Insiders with standing database access could alter data outside the Ledger's rules.

## Decision
1. **Service identity and mTLS.** Istio runs in the application cluster in STRICT mTLS mode. Each service has its own
   identity. AuthorizationPolicies allow only the calls declared in the LikeC4 model; everything else is denied.
   Kubernetes NetworkPolicies are default-deny. Egress goes through an allow-list proxy.
2. **Secrets.** HashiCorp Vault issues short-lived, per-service database credentials (dynamic secrets) and the
   certificates for mTLS (internal PKI). Vault auto-unseals with the HSM. No passwords live in config, images or Git.
3. **Kafka** uses mTLS client certificates and per-topic ACLs. Only the owning service may produce to its topics.
4. **Privileged access.** A PAM suite is the only path for humans to hosts, databases and Kubernetes. Access is
   just-in-time, MFA-protected, approved and recorded. There are no standing admin accounts, and break-glass is alerted.
5. **Zones.** Vault, PAM and SIEM sit in a management zone reachable only from the admin network.

## Alternatives
- **Network segmentation only, without mTLS:** simpler, but it trusts anything inside a segment and does nothing about lateral movement.
- **Kubernetes Secrets with sealed-secrets:** better than plain text, but the credentials are still long-lived and there's no dynamic DB credential issuance.
- **Linkerd instead of Istio:** lighter, but authorization policies are less expressive. Either is acceptable; Istio is assumed.

## Consequences
- Every service must handle credential renewal; the Vault agent sidecar or CSI driver does this.
- Vault and Istio become tier-0 dependencies. They need HA, DR replication to the DR site, and runbooks.
- Authorization policies must be kept in step with the model. Generating them from LikeC4 relationships is a candidate.
- Operations staff lose convenient direct access. That is the intended effect, so plan PAM onboarding early.
