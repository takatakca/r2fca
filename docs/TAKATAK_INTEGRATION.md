# R2F -> TAKATAK integration

## Status

The R2F frontend is being prepared for direct GitHub-native development and a server-to-server TAKATAK connection.

A production R2F lead-ingest endpoint is **not yet claimed as live**. The current TAKATAK public website intake is designed for takatak.ca and is same-origin; it must not be reused from the R2F browser by weakening its protections.

Parent backend work: `takatakca/takatak-v1#160`.

## Intended contract

R2F submits property-service requests from its server boundary to a dedicated versioned TAKATAK endpoint.

Minimum project payload to evaluate:

- R2F request/reference id
- service family/category/subcategory
- problem type
- residential/commercial
- property type
- urgency/timeline
- city/postal code
- description
- optional budget
- contact details
- preferred language
- consent/provenance
- source page
- acquisition channel/campaign
- UTM parameters
- supported click identifiers when present
- optional attachment references

## Security requirements

- Server-to-server only for privileged credentials.
- No master credential in browser JavaScript.
- Explicit product identity.
- Replay-resistant authentication.
- Idempotency key for create operations.
- Payload validation at both products.
- Rate limits.
- Audit metadata.
- Tenant/business scoping.
- Correlation id on responses/errors.
- PII minimization for downstream FLEXS/QMAPS projections.

## Failure behavior

If TAKATAK is temporarily unavailable, R2F must not claim that a request was accepted by TAKATAK. Retry/queue behavior will be implemented only once the approved contract and hosting persistence model are known.

## Child integrations

TAKATAK, not R2F, orchestrates QMAPS and FLEXS.

- QMAPS supplies candidate business/category/service-area information through its TAKATAK adapter.
- FLEXS receives authorized opportunity projections from TAKATAK.
- Neither child app owns the master R2F lead/project state.
