# Work log

- 2026-12-25 | Codex | klean/p0-06-privacy-response-20261223 → PR #19 | Opérations inconnues refusées avant le réseau. Contrôle de cohérence du nombre de fiches renvoyées pour une demande d’accès traitée. 5 échecs reproduits puis 10/10 tests Node sur transport simulé. | Vérifier la CI et faire approuver le périmètre des champs avant publication.

- 2026-12-25 | KLEAN | klean/p0-06-privacy-response-20261223 → PR #19 | done | added tests for privacy acknowledgement allowlist | merge only on green exact-head CI; upstream contract still unverified
- 2026-12-20 | Codex | docs/r2f-live-successor-20261214 → PR #17 | brouillon | diagnostic HTTP, réseau et délai, 9/9 tests ciblés, deux GET 503 | attendre CI et santé publique

- 2026-12-20 | Codex (signé) | docs/r2f-live-successor-20261214 → PR #17 | sonde GET publique corrigée et vérifiée localement | Valider le type JSON et borner chaque réponse à 8 Kio. Les sept tests de la sonde passent sans réseau externe. | Attendre la CI exacte et le reçu Coolify. Aucune nouvelle requête publique dans cette passe.

- 2026-12-20 | Codex | docs/r2f-live-successor-20261214 → PR #17 | brouillon aligné sur #15, sept GET publics à 503 | réconcilier les preuves de source, de CI et de production | budget Actions et reçu Coolify à confirmer sous autorisation propriétaire avant livraison

- 2026-12-20 | Codex (signé) | feat/r2f-privacy-client-20261208 → PR #16 | état de la demande en cours protégé ; recette React simulée passée | Verrouiller le formulaire et le redémarrage pendant l’envoi. Une réponse antérieure ne peut plus remplacer une vérification redémarrée. Le redémarrage est réactivé après un échec. | Attendre la CI exacte et la recette autorisée après mise à disposition du backend TAKATAK.

- 2026-12-20 | Codex (signé) | feat/r2f-privacy-client-20261208 → PR #16 | contrat client corrigé, recette synthétique vérifiée | Lire le requestId renvoyé par la fonction serveur hors de data. Le formulaire poursuit la vérification et une relance de la demande réutilise le même identifiant. | Attendre la CI exacte et la recette autorisée après preuve de migration et configuration TAKATAK.

- 2026-12-08 | ChatGPT @ Chat | PR #16 + master PR #544 (draft) | active | R2F CI 68/68 green; master privacy API + staff workflow CI pending | certify master DB CI, owner SMTP/secrets, retention, LIVE

- 2026-12-07 | ChatGPT | PR #15 | PR #15 | CI verte et route export lue | API droits individuels

- 2026-12-07 | ChatGPT | PR #15 | PR #15 | audit SEO permissions et CI documentaire | API identité et droits serveur

- 2026-12-07 | ChatGPT | PR #15 | PR #15 | CI 64/64, concurrent actualisé, coordination #538 | droits serveur et LIVE

- 2026-12-07 | ChatGPT | PR #15 | PR #15 | 63/64, locale fix, master issue #538 | CI nouvelle et contrat

- 2026-12-07 | ChatGPT | PR #15 | PR #15 | relance 403, tests huit étapes ajoutés | CI nouvelle, maître ES, droits

- 2026-12-07 | ChatGPT | PR #15 | PR #15 | CI 61/61, maître FR/EN confirmé, tests ajoutés | CI nouvelle, droits et LIVE

- 2026-12-07 | ChatGPT | PR #15 | PR #15 | TS2345 corrigé en code, catégories et erreurs traduites | CI, maître ES, droits et LIVE

- 2026-12-07 | ChatGPT | PR #15 | PR #15 | CI 61/61, options traduites | CI nouvelle, catégories, droits, Drive

- 2026-12-07 | ChatGPT | PR #15 | PR #15 | CI npm 404 relancée, politique préliminaire et traductions partielles | CI, droits, options et LIVE

- 2026-12-07 | ChatGPT | PR #15 | PR #15 | CI 60/60, test retrait inter-onglets ajouté | CI nouvelle, traductions et politique

- 2026-12-07 | ChatGPT | PR #15 | PR #15 | CI précédente 58/58, tests serveur ajoutés | CI nouvelle, inter-onglets, politique et traductions

- 2026-12-07 | ChatGPT | PR #15 | PR #15 correctifs poussés | CI 55/57 ancienne, retrait inter-onglets, serveur fail closed | CI nouvelle, tests serveur, politique et traductions

- 2026-12-07 | ChatGPT | PR #15 | code et tests poussés, CI non vérifiée | consentement capture/retrait/réessais | audit serveur, politique, traductions, Drive quota et LIVE

- 2026-12-07 | ChatGPT | PR #15 | PR #15 code partiel, CI non certifiée | Header et préférences/attribution | audit capture amont, tests, politique et LIVE

- 2026-12-07 | ChatGPT (GPT-6) pour Taktak | docs/r2f-sitewide-directives-20261207 → PR à ouvrir | documentation créée, fonctionnalités sitewide non publiées | Vérification publique accueil r2f.ca (français); inspection Header/LeadForm; aucun montant de rabais ni route privacy/inscription confirmé; note des exigences FR/EN/ES, popup, aide mobile et Loi 25 | prochaine étape : concevoir/implémenter les fonctions essentielles sur branche dédiée; inscription/avantage et détails juridiques à confirmer; aucune publication LIVE ni action externe


Newest first, one line per piece of work. Rule: `AGENTS.md` › Work log rule.
Format: `YYYY-MM-DD | agent | branch → PR | status | what | next step`

- 2026-12-14 | ChatGPT (GPT-6.2) | docs/r2f-live-successor-20261214 → PR pending | blocked: owner Coolify access / fresh public health path / per-item approval | Main CI 55/55; deploy skipped; PR16/544 draft; direct health, integration, manifest and comparator routes inaccessible; no safe production mutation | Owner: provide app-scoped read-only Coolify evidence and approve each private config or synthetic POST separately

- 2026-12-06 | ChatGPT (GPT-6) pour Taktak | main b0f730ada17 → docs/r2f-live-postmerge-handoff-20261206 | PR #13 fusionnée, CI main 47668766037 verte, CD 47668866315 skipped, pas LIVE prouvé | Comparateur de 3 devis de client + contrôles RBQ déclaratifs + impression locale, source d'un concurrent direct et correctif routeTree/build-first, relève signée GitHub + Drive | étape externe propriétaire : Coolify R2F/rollback/config, SHA public, lead réception tenant avec oui Matt par item, sans achat ni staging


- 2026-12-06 | ChatGPT (GPT-6) pour Taktak | feat/r2f-quote-comparison-live-20261206 → PR #13 | correction CI typegen poussée, en validation | Reproduction via logs Actions 47668372032 de routeTree.gen.ts absent pour nouvelle route; pipeline et QA build-first, sans éditer generated file | vérifier CI exacte après derniers commits; aucun déploiement LIVE ni soumission client; propriétaire requis pour Coolify/POST


- 2026-12-06 | ChatGPT (GPT-6) pour Taktak | feat/r2f-quote-comparison-live-20261206 → PR #13 | code concurrentiel poussé, LIVE non prouvé | PR #12 fusionnée ee3b1664; comparaison d'un concurrent SoumissionRenovation.ca, outil privé de trois devis/écart/points déclaratifs + accès accueil/conseils, note Drive existante; /health direct inobservable (DNS du conteneur) | vérifier CI du commit exact, finaliser PR, coordonner hébergeur LIVE et rollback sans achat, pilote, POST ni contact sans oui Matt par item


- 2026-12-06 | ChatGPT (GPT-6) pour Taktak | docs/r2f-live-readonly-audit-20261206 → PR #12 | PR #12 code poussé, CI exacte 47614106147 verte, LIVE non déployé | Vérification GitHub main 1224338367, CI 47590249998 verte, CD 47590342649 skipped; nouvelle note signée Drive 10plOUVn8u_s8w4oBbt2tDrwWicCN-yDn2Qd7ULrE_CM; outil GET-only SHA/health + tests, correction d'alias R2F≠R2NETTE signalée | lancer CI PR, constater vrai SHA LIVE et dossier Coolify; aucun achat ni POST ni message tiers sans oui Matt par item, LIVE seulement


- 2026-12-05 | Codex pour Taktak | release/r2f-verification-20261205 → PR #10 | code validé, production bloquée sur la configuration de réception | CI 47589843878 verte (45 tests, typecheck, build), parcours public essayé jusqu’à l’envoi et refusé sans référence | vérifier la publication et configurer l’application R2F dans Coolify, puis rapprocher une référence côté TAKATAK

- 2026-12-05 | Taktak R2F (Codex) @ Work | fix/r2f-ci-accessibility-20261205 → PR #9 | PR #9 — code 3933ea05034b85b6f1ced62e1171a9188070a2dd, CI 47488324793 verte | Deux échecs reproduits puis corrigés : requête du test sur menu masqué, promesse 24 h retirée; Node 22.23.5, typecheck, 42/42 tests et build réussis; cinq docs actualisés | vérifier CI du HEAD documentaire, coordonner fusion; production actuelle /health 200 mais /health/integration 503 unconfigured, aucun lead envoyé

- 2026-10-24 | ChatGPT (GPT-6) | feat/r2f-secure-intake-and-ux → PR #7 | docs poussés; OneDrive non accessible | Création notes d'agents signées, dossier financement/prise de contrôle client, protocole OneDrive et actualisation des cinq docs | vérifier l'accès réel OneDrive puis lire notes préexistantes avant écriture; PR #7 encore sans CI exécutée, aucun déploiement vérifié

- 2026-10-16 | ChatGPT | feat/r2f-secure-intake-and-ux → PR #7 | code pushed; validation CI bloquée | Attribution marketing strictement allowlistée, référent réduit à son origine, anciennes sessions nettoyées, reçu local sans promesse de jumelage, tests ajoutés | CI 38953920976 sans runner ni étapes, issue #8; valider typecheck/Vitest/build puis fusionner uniquement après succès; cible R2F et TAKATAK #163 à vérifier

- 2026-10-15 | ChatGPT | feat/r2f-secure-intake-and-ux → PR #7 | PR #7 — code pushed, CI runner blocked | Sanitized remaining SSR error logs; accessible mobile menu with aria-expanded/Escape/focus and tests; reviewed real GitHub status | CI run 38733994639 failed before any step (runner_id=0); tracked in #8, investigate Actions eligibility before merge; production target and TAKATAK #163 still blocked

- 2026-10-14 | ChatGPT | feat/r2f-secure-intake-and-ux → PR #7 | active: CI runner blocked | Prevent signed customer payload/HMAC redirects, reject unsafe origins and IDs, preserve identical retries, redact client diagnostics, remove unsupported UI claims, add security tests | PR CI through run 38629010303 still fails with 0 steps and runner_id=0; tracked in issue #8. Cannot verify code or merge; inspect account Actions/billing/runners and retry only after remediation; backend V1 release coordinator must handle PR #163

- 2026-10-14 | ChatGPT | main → PR #6 | done | Added public sitemap.xml and robots discovery, excluded inactive login from indexing, verified CI tests/build | continue production dependency work only with verified R2F app and master intake; independent accessibility/SEO checks remain

- 2026-10-14 | ChatGPT | main → PR #5 | done | Merged contextual city/service/problem navigation with one-use prefill and regression tests; PR CI green | check main CI; next: staging/accessibility and authorized TAKATAK tracking API; production integration remains blocked

- 2026-10-14 | ChatGPT | main → PR #4 | done | Merged validated lead form, campaign attribution, honest confirmation flow, French-Canadian fallback pages and five handoff documents; PR CI green | verify main CI and continue independent tasks; production remains blocked on master intake and R2F hosting

- 2026-10-14 | ChatGPT | feat/r2f-production-readiness → PR #3 | done | Added Coolify-ready Node 22 container, liveness endpoint/test, gated GitHub→Coolify workflow, fixed no-op contact/login/pro paths, preserved homepage draft, and guarded empty confirmation; code CI passed | merge PR #3 to main; production blocked on approved target, DNS/TLS and server-only TAKATAK credentials
- 2026-10-14 | ChatGPT | feat/takatak-r2f-lead-submit → PR #2 | done | Merged signed server-only TAKATAK intake, consent/attribution and resilient lead submission into main; typecheck, tests and build passed | activate TAKATAK parent endpoint and credentials before processing real leads
- 2026-10-14 | ChatGPT | main → PR #1 | done | Merged GitHub-native foundation after successful R2F CI | signed intake and deployment-readiness follow-up
- 2026-10-08 | claude (owner setup) | default branch | done | Added the work log rule, this log and the stop reminder | every agent follows AGENTS.md › Work log rule
