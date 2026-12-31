# ADR-0016: Controlled customer lookup, and STR filing from Fraud & AML

- Status: Proposed
- Date: 2026-12-31
- Amends: ADR-0011
- Views: `customerDataComponents`, `regReportingComponents`, `fraudAmlComponents`, `riskOversight`, `riskRealtime`

## Context
Events carry only `customer_id` and tokens (SECURITY.md, S4), and the warehouse holds only hashed National IDs (ADR-0011).
That protects privacy, but several services had no way to get the data they need:
- I-Score submissions and inquiries identify people by National ID.
- Suspicious transaction reports (STRs) must name the person. They were also built from the warehouse, so they waited for
  end of day and the Ledger tie-out.
- Notifications had no mobile number, and Documents had no name or address.

There is also a confidentiality risk. `StrFiled` went to every consumer, including the analytics warehouse. A customer must
not find out that they were reported, so few people should be able to see it.

## Decision
1. The Customer Service, which owns this data, offers a **Customer Lookup API** (gRPC, mTLS). Each caller gets only its own fields:

   | Caller | Fields | Used for |
   |---|---|---|
   | Notifications | Mobile, email, language, consent | Sending messages |
   | Documents | Name, address, language | Statements and contracts |
   | Lending | National ID, name | I-Score inquiry |
   | Regulatory Reporting | National ID, name (batch) | I-Score monthly file |
   | Fraud & AML | Full identity of one person | STR filing |

2. Every National ID read is recorded as an `IdentityRead` event: who, which customer, and why. Never the value itself.
3. Regulatory Reporting works with `customer_id` until the report is approved. National IDs are added **only while the encrypted
   I-Score file is written**, and are not stored.
4. **Fraud & AML files STRs directly** with the EMLCU after a second officer approves, without waiting for end of day.
5. `StrFiled` and `IdentityRead` go to a **restricted audit topic**. Kafka ACLs allow only the Audit Trail Service to read it, and
   audit searches on it need a separate role. Two other paths are closed as well:
   - **SIEM:** the Audit Trail Service forwards staff actions to the SOC. For restricted records it sends only that a record
     exists, never the customer, the case or the type of action.
   - **Alerts:** `FraudAlertRaised` covers fraud only. AML alerts and STR approvals stay in the Fraud & AML case database.
6. The Customer Service is the only owner of marketing consent. Notifications no longer keeps a copy.

## Alternatives
- **Put contact data and National IDs in events:** no lookups needed, but personal data would spread to every consumer, the
  warehouse and the immutable raw archive, where it cannot be deleted.
- **Keep clear National IDs in a restricted warehouse table:** simple for I-Score, but the analytics platform would then hold the
  most sensitive data in the bank.

## Consequences
- Five services now depend on the Customer Service. Notifications can retry, because it is asynchronous. A loan application waits.
- The monthly I-Score file reads many customers. It needs a batch call with a rate limit so that onboarding is not slowed.
- Kafka ACLs become a confidentiality control, so test them in CI.
- To confirm with Compliance: the EMLCU channel and format, filing deadlines, and who may see STR records.
