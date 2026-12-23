# R2F RAPIDE2FIX — Loi 25 release checklist

Status date: 2026-12-20. This is an implementation and evidence checklist, not a legal opinion or a declaration of compliance.

## Verified source-level implementation

| Control | Evidence | State |
|---|---|---|
| Privacy rights entry point | `/confidentialite`, linked in the site footer | Implemented in PR #16. CI on the reconciled branch is pending. |
| Languages | FR / EN / ES copy and browser language detection | Build, typecheck and 68 tests passed on [the previous R2F head](https://github.com/takatakca/r2fca/actions/runs/48010153760), `6ad802b64878e86098ada75a745995c9a57f0969`. |
| Rights intake | Email OTP, signed server-to-server API, challenge/request/event ledger | R2F PR #16 and TAKATAK V1 commit [`fc308db`](https://github.com/takatakca/takatak-v1/commit/fc308db02702d18f4023b5669aa096f10405be19). |
| OTP security | 6-digit code, 5-minute expiry, HMAC hash, 5 attempts, per-email cooldown and hourly limit | Source-level; live SMTP not tested |
| Tenant isolation | configured client UUID, tenant-filtered queries, composite event FK, RLS and Data API grant revocation | [TAKATAK PR CI passed](https://github.com/takatakca/takatak-v1/actions/runs/50638193291). Production migration evidence is pending. |
| Staff processing | tenant-scoped dashboard and API, history, audit log, notification, explicit completion attestation | Source-level; staff runtime not tested |
| Consent withdrawal | marketing consent set to false on matching R2F leads | Source-level and DB regression added |
| Customer lead intake | optional attribution storage requires an explicit local consent flag; unverified attribution is stripped before TAKATAK submission | Source-level; no external analytics vendor found in the reviewed code paths |

## Legal and operational release gates — not yet verified

1. **Responsible person:** the page no longer publishes the unverified name previously present in the draft. It identifies the statutory default role and provides the public R2F phone/address from the site's contact data. Owner must confirm the actual accountable person, whether a written delegation exists, and approve the published coordinates.
2. **Purposes and collection means:** confirm the complete inventory of fields, forms, phone intake, logs, session/local storage, and any other collection means across the production site.
3. **Recipients and service providers:** confirm the legal names/categories of TAKATAK, hosting, database/storage, email/SMTP, monitoring and any other processors; identify which parties receive which fields.
4. **Outside-Québec processing:** confirm each provider's processing/storage locations. Where information is communicated or entrusted outside Québec, complete the required privacy impact assessment, adequate-protection determination and written agreement before activation.
5. **Retention/destruction:** owner must approve a retention schedule by data category, including leads, activity notes, attachments, OTP challenges, request/event/audit logs, backups and legal holds. Implement automated deletion/retention only after that schedule is approved.
6. **Governance and complaints:** approve the internal privacy governance policy, staff roles/access, complaint-handling process, incident register and incident response/escalation procedure.
7. **Consent:** verify that each purpose has a separate, understandable, freely given choice; marketing is not bundled with contact/service consent. Confirm the real visitor-facing consent controls and withdrawal behaviour.
8. **Identity verification:** current email OTP demonstrates mailbox control only. Define proportional identity verification for requests involving sensitive records, email changes, phone-only leads, attachments or suspected impersonation.
9. **Access completeness and portability:** current access export covers the R2F `Lead` rows only and caps automatic results at 500. It does not yet demonstrate a complete export of related lead activities, attachments/file contents, master identity records or every other system holding the person's data. Structured export and paginated/manual completion must be proven before calling an access request fully fulfilled.
10. **Rectification/deletion execution:** the staff workflow records processing and completion attestation; it does not itself update/delete every linked record, attachment, backup or downstream copy. Define and test the actual execution procedure, retention exceptions, downstream notifications and completion receipt.
11. **Incident register and training:** prove staff roles, training, access restrictions and a maintained confidentiality-incident register.
12. **Production evidence:** verify the exact R2F Coolify resource, domain, branch, deployment, rollback image, served SHA, health endpoints, integration health, SMTP delivery and the request reference in the correct TAKATAK tenant. Existing issue #11 remains open.

## Release constraints

- R2F PR #16 is a draft. TAKATAK V1 integrated PR #544 at `fc308db02702d18f4023b5669aa096f10405be19`.
- Verify the receipt for production migration `20261208010000_r2f_privacy_rights` and the server configuration before testing email verification on the public site.
- No live SMTP email, customer lead POST, production deploy or real data deletion was performed.
- Do not close issue #11 or send a `TERMINÉ` notice until the exact production SHA, health, integration and tenant-scoped evidence are confirmed.
- Do not invent retention periods, processor names/locations, legal identity, consent or deployment facts.

## Official Québec reference

Commission d'accès à l'information du Québec (CAI):
- Principaux changements apportés par la Loi 25: https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25
- Collecte de renseignements personnels: https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/collecte-renseignements-personnels_entreprises/
- Conservation et destruction: https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/conservation-destruction-renseignements-personnels
- Responsabilité de l'entreprise: https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/responsable-protection-renseignements-personnels-entreprise
