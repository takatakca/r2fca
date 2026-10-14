# R2F deployment

## Current direction

R2F is GitHub-native, independent from the Lovable build runtime. It uses TanStack Start, Vite, Nitro, and Node.js 22. Production hosting for `r2f.ca` remains **unverified / not configured here**.

## Quality and build

```sh
npm install --legacy-peer-deps
npm run qa
```

Expected output: `.output/`. Direct Node startup after building: `npm start` (`.output/server/index.mjs`).

## Docker / Coolify

A portable image is prepared in `Dockerfile.coolify`. See [COOLIFY_READINESS.md](./COOLIFY_READINESS.md) for setup, port `3000`, health URL `GET /health`, deployment and rollback gates. Building the image alone does not publish the site.

## R2F signed TAKATAK intake

Set these **server-side runtime secrets** only after verifying the corresponding TAKATAK V1 signed intake service:

- `TAKATAK_R2F_API_ORIGIN`
- `TAKATAK_R2F_INTEGRATION_ID`
- `TAKATAK_R2F_INTAKE_SECRET` (at least 32 characters)

Never expose them to client JavaScript or GitHub. The R2F form must fail closed when the upstream service or configuration is unavailable; do not invent a success reference.

## Release gate

Before promoting to production, verify:

1. approved R2F server/Coolify target with access and IP;
2. ownership, apex and optional `www` DNS records;
3. valid HTTPS/TLS;
4. runtime secrets and activated master TAKATAK intake;
5. health check `/health` and SSR app availability;
6. test request with accepted backend reference;
7. rollback procedure;
8. GitHub -> Coolify deployment webhook/automatic release;
9. staging smoke checks and production verification;
10. documented environment and owner production approval.

Track exact evidence and changes in `WORKLOG.md`. Do not call a passing CI build a production deployment.
