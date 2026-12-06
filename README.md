# R2F RAPIDE2FIX

R2F RAPIDE2FIX is a Quebec property-services acquisition experience in the GROUPE TAKATAK ecosystem.

## Architecture

- **This repository (`takatakca/r2fca`)** owns the R2F customer-facing website/app experience.
- **`takatakca/takatak-v1`** is the central operations brain and system-of-record orchestration layer.
- **FLEXS** is the professional opportunity/lead surface.
- **QMAPS** is the local business, category and service-area discovery layer.
- Products integrate through explicit, secured, versioned APIs. R2F does not share databases with sibling products.

R2F is developed directly from GitHub. Lovable is no longer part of the runtime, build or deployment architecture.

## Local development

Requirements:
- Node.js 22
- npm

```sh
npm install
npm run dev
```

## Quality checks

```sh
npm run build
npm run typecheck
npm test
```

Or run the combined gate:

```sh
npm run qa
```

## Production runtime

The application uses TanStack Start with Nitro. A production build is created with:

```sh
npm run build
```

and started with:

```sh
npm start
```

The expected Nitro Node entry is `.output/server/index.mjs`.

No production deployment target is claimed until the repository's hosting target, domain, secrets and release approval are explicitly configured and verified.

## TAKATAK integration

See:
- `docs/TAKATAK_ECOSYSTEM.md`
- `docs/TAKATAK_INTEGRATION.md`
- `docs/TAKATAK_INTEGRATION_STATUS.md`
- `docs/TAKATAK_DEPLOYMENT.md`
- `docs/TAKATAK_AGENT_HANDOFF.md` (historical migration record)
- **`docs/PROJECT_STATUS.md`** (live project status)
- **`docs/TASK_QUEUE.md`** (priority implementation backlog)
- **`docs/AGENT_HANDOFF.md`** (agent continuity/restart state)
- **`docs/DEPLOYMENT.md`** (production release gates and steps)
- **`docs/DECISIONS.md`** (accepted architecture and technical decisions)

Parent TAKATAK work: `takatakca/takatak-v1#160`.
