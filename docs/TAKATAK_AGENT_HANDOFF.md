# R2F agent handoff

## Repository

`takatakca/r2fca`

## Architecture

R2F is the customer-facing property-services acquisition product. `takatak-v1` is the central operations brain. FLEXS and QMAPS are sibling products reached through TAKATAK-controlled adapters.

## 2026-10-10 migration

Requested:
- stop using Lovable;
- preserve current R2F visual code;
- make GitHub authoritative;
- prepare direct TAKATAK integration;
- prepare deployment without inventing production readiness.

Implemented on branch `chore/github-native-r2f-foundation`:
- Lovable Vite config dependency removed from package manifest;
- standard TanStack Start/Vite/Nitro config;
- Lovable client telemetry hook replaced with provider-neutral error reporting;
- Lovable project binding removed;
- README/agent rules updated;
- GitHub CI added;
- ecosystem/integration/deployment/status documentation added.

Blocked:
- real R2F -> TAKATAK intake endpoint is not yet implemented/verified;
- production hosting target is not documented.

Next safe work:
1. make this branch pass CI;
2. merge after review;
3. implement TAKATAK V1 issue #160 as a separate backend PR;
4. wire R2F lead submission to the verified contract;
5. configure an approved deployment target and smoke tests.
