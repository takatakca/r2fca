# TAKATAK integration status

## Revalidation indépendante — 2026-12-14 (ChatGPT GPT-6.2)

- Source : main `3c2b110059ca9096ebb0a26ba22c945ce0d2e377`; CI exacte main #47669105617 SUCCESS.
- PR #15 ouverte/non-brouillon, CI exacte #47998431658 SUCCESS; PR #16 ouverte/brouillon, CI exacte #48010153760 SUCCESS (68/68 tests). Les deux branches divergent (25 commits d'avance et 18 de retard dans la comparaison) et se chevauchent dans plusieurs fichiers applicatifs : aucune fusion isolée.
- Dépendance `takatakca/takatak-v1#544` ouverte/brouillon, tête `0436c7a69d24a96163ab8cb1abf1b273221ed7e1`, CI exacte #48550415777 SUCCESS; migration source-only, non appliquée.
- Production : accueil rendu par le lecteur web depuis un crawl de la semaine précédente; endpoints santé et routes de comparaison/confidentialité non lisibles par ce lecteur. GET direct du conteneur bloqué par DNS local. Pas de SHA LIVE, configuration, rollback ou réception de lead prouvés.
- P0 inchangé : propriétaire/administrateur doit identifier l'app Coolify R2F, rollback, révision et secrets serveur; vérifier les deux endpoints GET; autorisation séparée avant tout POST synthétique et rapprochement de référence dans le bon tenant.
- Le workflow Coolify contient un POST webhook conditionné par `R2F_COOLIFY_ENABLED`; état actuel de cette variable non vérifiable. Aucun merge main ni déploiement déclenché.
- Loi 25 : limites d'export (Lead seulement, max 500), traitement manuel rectification/suppression, preuve OTP limitée au contrôle de la boîte courriel, calendrier de conservation et responsabilités/fournisseurs à approuver; pas de conformité déclarée.
- Aucun courriel, POST, migration hébergée, achat, staging, déploiement, merge ou lecture de secret effectué.
- Détail complet : `docs/SESSION_2026-12-14.md`.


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
