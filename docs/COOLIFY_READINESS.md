# R2F — Portable Coolify deployment preparation

Status: **PREPARED, NOT DEPLOYED**. This repository does not designate an approved R2F hosting target and does not establish working `r2f.ca` DNS/TLS. Do not assume another TAKATAK website's server is valid for R2F.

## Image

- Dockerfile: `Dockerfile.coolify`
- Build context: repository root
- Stack: TanStack Start + Nitro with Node.js 22
- Internal port: `3000` with `0.0.0.0` bind
- Start command: `node .output/server/index.mjs`
- Health: `GET /health` returns `{"status":"ok","service":"r2f"}`
- Build: `docker build -f Dockerfile.coolify -t r2f:local .`
- Local test: `docker run --rm -p 3000:3000 r2f:local` then `curl -fsS http://localhost:3000/health`

## Sensitive configuration

The R2F intake adapter requires **server-only runtime secrets**:

- `TAKATAK_R2F_API_ORIGIN` (approved HTTPS TAKATAK endpoint)
- `TAKATAK_R2F_INTEGRATION_ID`
- `TAKATAK_R2F_INTAKE_SECRET` (minimum 32 characters)

Add them to Coolify runtime environment, not build args, source control or `VITE_` variables. Enable matching dedicated credentials for the TAKATAK V1 intake endpoint after that endpoint is production-ready. If not configured, requests must fail visibly rather than showing false success.

## Production promotion gates

1. Confirm approved R2F infrastructure, SSH access and target hostname/IP.
2. Confirm apex + optional `www` DNS, public HTTPS and certificate.
3. Configure dedicated Coolify app with Dockerfile above, container port 3000, health check `/health`.
4. Verify live master TAKATAK intake contract and runtime credentials with synthetic test data.
5. Verify SSR home page, request form reference returned by TAKATAK and mobile UI.
6. Connect Github -> Coolify deployment webhook, monitor build logs and configure rollback.
7. Record deployment IDs, health checks, and rollback commands in `WORKLOG.md`.

Do not invent a server destination, webhook token, production result or DNS value.
