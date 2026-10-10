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


## Implemented R2F server adapter

The R2F frontend now has a TanStack Start server function that:

1. validates the browser payload with Zod;
2. reads TAKATAK credentials only on the R2F server;
3. signs the exact JSON body with HMAC-SHA256;
4. sends it to `POST /api/v1/integrations/r2f/leads`;
5. returns only the public TAKATAK reference or a normalized failure state to the browser.

Server environment variables:

- `TAKATAK_R2F_API_ORIGIN`
- `TAKATAK_R2F_INTEGRATION_ID`
- `TAKATAK_R2F_INTAKE_SECRET`

The corresponding TAKATAK V1 endpoint is under review in `takatakca/takatak-v1#163`. Until both sides are merged and their server-only variables are configured, the frontend fails closed and does not display a false success confirmation.
