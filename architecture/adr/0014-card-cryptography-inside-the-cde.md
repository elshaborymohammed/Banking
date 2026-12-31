# ADR-0014: Generate card numbers and check PIN, CVV and ARQC inside the CDE

- Status: Proposed
- Date: 2026-12-31
- Amends: ADR-0007
- Views: `cardAuthorization` (dynamic), `securityCde`, `cardSwitchComponents`, `cardVaultComponents`, `cardsComponents`, `cardsIssuingComponents`

## Context
ADR-0007 keeps clear PANs inside the cardholder data environment (CDE) and gives the Cards Service tokens only. The
model did not match that decision:
- Cards sent a PAN to the vault to be tokenized at issuing, so Cards had held the PAN first.
- Cards verified PIN, CVV and ARQC in the HSM. Those checks need the PAN, which Cards does not have.
- Scheme clearing files, which contain PANs, went straight to Reconciliation.
- "Card production" was allowed to detokenize, but nothing in the model did it.
- The stand-in processor approved transactions but had nowhere to store them. A crash would lose approved money movements.

## Decision
1. **The vault generates the PAN** from the product's BIN range. Cards asks for a card and gets back a token, the last
   four digits and the expiry date.
2. **The Card Switch Adapter does the card cryptography.** It already runs in the CDE and has the PAN from the scheme
   message. It checks MAC, PIN, CVV and ARQC in the HSM and creates the response cryptogram. Cards receives a token and
   pass / fail results, and still makes the decision to approve or decline.
3. **Clearing files are tokenized in the CDE** before they go to Reconciliation.
4. **The vault sends personalisation files** to an external card bureau, encrypted under a key shared only with the bureau.
5. **Stand-in gets its own PostgreSQL database** in the CDE. A decision is stored before the scheme gets its answer,
   then sent to Cards as an advice until Cards confirms it. The key is the scheme reference, so repeats are safe.

## Alternatives
- **Keep the checks in Cards and accept Cards in the CDE:** fewer changes, but Cards, its database and its team all come under
  the full set of PCI DSS controls. That is what ADR-0007 set out to avoid.
- **Put the checks in the vault:** also inside the CDE, but the vault would need scheme message details, which belong in the adapter.
- **Buy card processing:** the processor does all of this. It is still the strongest alternative, and build or buy is still open.

## Consequences
- Cards is outside the CDE but connects to it. It stays in PCI DSS scope with fewer controls; it is **not** out of scope.
  Confirm the boundary with the QSA.
- Stand-in is an **exception to rule 6**: it approves without limits or fraud checks while Cards is down. A floor limit
  per card and per day caps the exposure. The business must set that limit.
- **Open:** the adapter has no list of blocked cards, so during stand-in it could approve a stolen card below the floor limit.
  Decide whether Cards should send it a blocked-card list, or whether the schemes' own stand-in service is enough.
- The adapter now holds more logic than translation. Keep business decisions in Cards, except stand-in.
- Showing a full card number in the app is not designed. If it is needed, the vault must serve it directly to the app.
