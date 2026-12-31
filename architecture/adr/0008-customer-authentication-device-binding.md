# ADR-0008: Customer authentication with device binding and transaction signing

- Status: Proposed
- Date: 2026-12-10
- Views: `securityEdge`, `paymentsComponents`, `instapayTransfer`

## Context
Account takeover through OTP phishing, voice social engineering (vishing) and SIM swap is the leading
fraud vector for retail digital banks, Egypt included. SMS OTP alone is phishable and vulnerable to SIM swap.
CBE requires strong customer authentication for electronic payments; the exact current requirements must be confirmed with Compliance.

## Decision
- **Device binding:** at first login, the app generates a key pair in hardware (Secure Enclave or StrongBox).
  IAM registers the public key after verifying a Play Integrity or App Attest token. A customer can bind
  only a small number of devices; adding one triggers a notification and a cooling-off period with reduced limits.
- **Login:** the bound device key (possession) plus a PIN or biometric unlock.
- **Payments:** step-up **transaction signing**. The device signs amount, beneficiary and nonce, and the server verifies the signature
  before posting. The signature is bound to the payment's idempotency key.
  In the model, the Payment Signature Verifier in Payments asks IAM, which holds the device keys, before limits are reserved.
- **SMS OTP** is used only for initial binding and recovery, with a SIM-swap check where operators provide it, plus extra
  verification (eKYC selfie match) for recovery. It never authorizes a payment on its own.
- **Tokens:** short-lived access tokens, device-bound refresh tokens (DPoP), server-side revocation.
- **Web banking** uses the mobile app to approve logins and payments (push approval with number matching) instead of SMS OTP.

## Alternatives
- **SMS OTP for login and payments:** cheapest and familiar to customers, but weak against SIM swap and phishing.
- **Hardware tokens:** strong, but costly and poor UX for retail customers. Fits corporate banking better.

## Consequences
- The mobile app becomes the authenticator, so recovery for lost devices must be designed carefully, because attackers will target it.
- Customers without smartphones need a fallback (branch or call centre with stronger verification). This depends on the target segment.
- Corporate banking would add maker-checker and hardware or app-based signing per corporate user.
