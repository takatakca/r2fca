# TAKATAK integration status

Last reviewed: 2026-10-14. Statuses below distinguish **merged code**, **unmerged dependencies**, and **live deployment**.

| Area | Status | Evidence / next gate |
| --- | --- | --- |
| R2F GitHub repository | DONE | `takatakca/r2fca` main is authoritative; Lovable runtime detachment merged in [R2F PR #1](https://github.com/takatakca/r2fca/pull/1) |
| R2F public frontend | IMPROVED | Existing TanStack Start pages preserved; misleading no-op contact/login/signup paths replaced in [R2F PR #3](https://github.com/takatakca/r2fca/pull/3) |
| GitHub CI | PASSING | R2F PR #2 and PR #3 passed typecheck, tests and production build; subsequent commits must remain green |
| R2F -> TAKATAK signing | CODE MERGED; NOT ACTIVE | HMAC-SHA256 server-only client, Zod validation, consent and attribution in [R2F PR #2](https://github.com/takatakca/r2fca/pull/2). Requires runtime credentials |
| TAKATAK master intake | DEPENDENCY OPEN | [TAKATAK V1 PR #163](https://github.com/takatakca/takatak-v1/pull/163) contains server endpoint, CI passed, but remains unmerged and not activated; [issue #160](https://github.com/takatakca/takatak-v1/issues/160) |
| Docker/Coolify portability | CODE PREPARED | `Dockerfile.coolify`, `GET /health`, and `docs/COOLIFY_READINESS.md` from R2F PR #3. Container not verified at actual production target |
| GitHub → Coolify auto-deploy | CODE PREPARED; DISABLED | `.github/workflows/coolify-deploy.yml` triggers only after green main CI when `R2F_COOLIFY_ENABLED=true`; requires approved app webhook and scoped API token |
| QMAPS matching adapter | SEPARATE DEPENDENCY | [QMAPS #1](https://github.com/takatakca/qmaps/issues/1); must remain TAKATAK-controlled |
| FLEXS opportunity adapter | SEPARATE DEPENDENCY | [FLEXS #2](https://github.com/takatakca/flexsca/issues/2); must remain TAKATAK-controlled |
| Production hosting/DNS/TLS | BLOCKED | No approved R2F production host, app resource, DNS/TLS or webhook recorded here |
| Production lead submission | BLOCKED | Configure and verify master TAKATAK integration + R2F server-only environment before sending customer data |
| Public website verification | NOT CONFIRMED | Requires deployment target, actual site URL, HTTPS and production smoke tests |

Do not upgrade a status without verifiable production evidence. A passing CI build is not a live deployment.
