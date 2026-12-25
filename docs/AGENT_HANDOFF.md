## 2026-12-25 — PR #19 · Codex

Base de travail `583f0e14f0e84c23201e572565f720640e3c887f`. Opérations inconnues refusées avant le réseau. Contrôle de cohérence du nombre de fiches renvoyées pour une demande d’accès traitée. 5 échecs reproduits puis 10/10 tests Node sur transport simulé. Vérifier la CI et faire approuver le périmètre des champs avant publication. Aucune mise en production par cette intervention.

## R2F #17 · 20 décembre 2026 · 17 h 14 HNE · signé Codex

La sonde distingue HTTP, réseau, délai dépassé et réponse illisible. Les neuf tests ciblés passent.

## Relève du 20 décembre 2026

#17 reprend le travail documentaire après la fusion de #15. Les directives de langue, d’inscription, d’aide et de confidentialité intégrées à main sont conservées. Le [relevé du 20 décembre](./R2F_LIVE_SUCCESSOR_2026-12-14.md#20-décembre-2026--preuves-actuelles) donne les sept réponses publiques, la cause de l’arrêt de CI et les SHA des PR associées.

Pour reprendre la livraison, obtenir le reçu de la ressource Coolify R2F existante, avec la révision active et l’image de retour. Après rétablissement de l’origine, vérifier la même révision par GET /health puis l’état de /health/integration. Toute soumission synthétique et sa vérification dans le tenant TAKATAK sont soumises à un accord distinct.

## Successor handoff — 2026-12-14 (NO-GO / NOT LIVE)

The latest verified source is main `3c2b110059ca9096ebb0a26ba22c945ce0d2e377`; CI #47669105617 SUCCESS (55/55 tests); Coolify deploy #47669214650 SKIPPED. PR #16 (R2F privacy client) and TAKATAK V1 PR #544 remain draft/unmerged. Issue #11 remains open. Direct health/integration/manifest and comparator routes could not be freshly verified; last-week homepage crawl is not release proof.

Read [R2F_LIVE_SUCCESSOR_2026-12-14.md](./R2F_LIVE_SUCCESSOR_2026-12-14.md) before continuing. Do not repeat PR #16 work or merge PR #16/#544. Next: obtain app-scoped read-only Coolify evidence (app/repo/branch/domain/image/SHA/rollback), then perform GET-only release checks. Any synthetic lead POST, private config, SMTP activation, migration or deployment needs its own explicit owner approval. No email, customer send, purchase, reset, logout, secrets or production writes.

# R2F.CA — AGENT HANDOFF / Relève après PR #13 (2026-12-06)

## État consolidé après fusion — 2026-12-06 (signature ChatGPT GPT-6)
- [PR #12](https://github.com/takatakca/r2fca/pull/12) fusionnée en `ee3b1664e8f5ffe78c110b70ef62a04e84a923e5` : vérification LIVE GET-only et notes.
- [PR #13](https://github.com/takatakca/r2fca/pull/13) fusionnée en **`b0f730ada17228db613807b2b216eb1467c1f75a`** : comparateur de **trois soumissions apportées par l'utilisateur**, prix CAD/différences, points d'analyse et impression locale; liens depuis `/` et `/conseils`. CI exacte de la PR [47668625078](https://github.com/takatakca/r2fca/actions/runs/47668625078) réussie après correction du codegen TanStack. CI main post-merge [47668766037](https://github.com/takatakca/r2fca/actions/runs/47668766037) **réussie**; CD Coolify [47668866315](https://github.com/takatakca/r2fca/actions/runs/47668866315) **ignoré**, donc LIVE non prouvé.
- **Ne pas confondre fusion et LIVE.** Les derniers déploiements GitHub Coolify sont `skipped`; l'URL publique `/comparer-soumissions`, la révision SHA servie et la config R2F→TAKATAK ne sont **pas** prouvées LIVE. Ancien état `/health/integration` 503 unconfigured et aucune référence de lead. Sondes directes du conteneur limitées par DNS local; pas de conclusion de panne globale.
- **Un concurrent étudié** : SoumissionRenovation.ca. Son réseau de trois entrepreneurs et ses contrôles/garanties annoncés ne sont **pas** présents chez R2F; notre outil compare les devis que le client possède et ne fabrique aucun devis ni validation. Preuves : [COMPETITIVE_REVIEW_2026-12-06.md](./COMPETITIVE_REVIEW_2026-12-06.md).
- **Drive** : [note privée signée](https://docs.google.com/document/d/10plOUVn8u_s8w4oBbt2tDrwWicCN-yDn2Qd7ULrE_CM/edit) dans `00 — Opérations TAKATAK`; compte connecté `takatak.ca@gmail.com`, aucun partage externe effectué. L'erreur de classification `r2fca`/Rapide 2 Nette dans l'ancien registre maître est signalée sans écrasement.
- **Blocage de finalisation 100 %** : [issue #11](https://github.com/takatakca/r2fca/issues/11) : propriétaire habilité doit identifier et authentifier la ressource Coolify R2F, confirmer rollback/secret/config API, publier LIVE et montrer SHA servie; tout envoi de demande même synthétique attend l'accord explicite de Matt par item et une preuve de référence retrouvée dans le bon tenant.
- **Aucun achat, aucun projet pilote/staging, aucun paiement, message externe ou POST.** CI de sécurité interne ne vaut ni déploiement ni pilote. **Signature : ChatGPT (GPT-6) — 2026-12-06.**

### Relève exacte
- Dernière tâche terminée : comparateur privé de trois devis intégré au code principal GitHub par PR #13, SHA de fusion `b0f730ada17228db613807b2b216eb1467c1f75a`. CI de code `47668625078` verte; CI main en vérification.
- Fichiers concernés : `src/lib/quote-comparison.ts`, `src/lib/quote-comparison.test.ts`, `src/routes/comparer-soumissions.tsx`, `src/routes/index.tsx`, `src/routes/conseils.tsx`, `.github/workflows/ci.yml`, `README.md`, `package.json`, `src/routes/README.md`, `docs/COMPETITIVE_REVIEW_2026-12-06.md`, cinq docs et `WORKLOG.md`.
- Incident corrigé : routeTree.gen.ts historiquement périmé; Vite build **avant** TypeScript lors des contrôles, sans édition manuelle du fichier généré.
- En cours : certification du site LIVE et intégration TAKATAK, **bloquée** sur la ressource Coolify, secrets serveur, preuve SHA et accord spécifique avant POST.
- Dernier SHA **code** fusionné avant ce commit documentaire : `b0f730ada17228db613807b2b216eb1467c1f75a`; lire le HEAD GitHub après ce PR documentaire pour la version complète. Aucune signature ne peut prévoir son propre SHA final.
- Vérifications : PR12/PR13, CI code, source concurrent public et note Drive, test de résolution GET conteneur (échec DNS). **Aucun déploiement ni test de lead réel effectué**.
- Prochaine action exacte : vérifier CI et CD main, identifier vraie app Coolify de R2F, version précédente et secret en coffre; activer publication LIVE autorisée, confirmer `GET /health.revision` = SHA et réception dans le bon tenant après accord item de Matt. Pas de staging/pilote, pas d'achat.
- Signature : ChatGPT (GPT-6), 2026-12-06.


## Incident CI et remédiation — 2026-12-06, ChatGPT (GPT-6)
- Première CI sur PR #13 [47668372032](https://github.com/takatakca/r2fca/actions/runs/47668372032) : TypeScript a échoué sur la nouvelle route `/comparer-soumissions`, absente du `src/routeTree.gen.ts` historisé. Tests et build n'ont pas démarré à cette exécution.
- **Cause précise** : TanStack Router génère automatiquement le typage des routes lors de la phase Vite build/dev; la CI du dépôt exécutait TypeScript **avant** le build. Pour respecter `src/routes/README.md`, pas d'édition manuelle du fichier généré.
- **Correction poussée** : `.github/workflows/ci.yml` ordonne désormais Build/génération → Typecheck → Test; `package.json` (`qa`), `README.md` et `src/routes/README.md` suivent la même procédure. Le nouveau passage doit confirmer les trois étapes réelles sur le SHA final.
- Le nouveau comparateur demeure **non déployé LIVE**. Aucune publication, dépense ni POST réalisé.
- Signature : ChatGPT (GPT-6), 2026-12-06.


## Finalisation LIVE et comparaison concurrentielle — 6 décembre 2026 (agent ChatGPT GPT-6)
- **Source actuelle** : `main` `ee3b1664e8f5ffe78c110b70ef62a04e84a923e5` après fusion de [PR #12](https://github.com/takatakca/r2fca/pull/12), préalablement validée sur son exact HEAD `8d82319a102968b006013839f14609eb643c489b` (CI [47614217339](https://github.com/takatakca/r2fca/actions/runs/47614217339) réussie). Cette fusion de code ne certifie **pas** un déploiement LIVE Coolify.
- **Concurrent unique** : [SoumissionRenovation.ca](https://soumissionrenovation.ca/fr/comment-ca-fonctionne) présente la comparaison de trois devis, des contrôles d'entrepreneurs annoncés et une garantie conditionnelle. Analyse et sources : [COMPETITIVE_REVIEW_2026-12-06.md](./COMPETITIVE_REVIEW_2026-12-06.md).
- **Nouvelle fonctionnalité codée sur branche `feat/r2f-quote-comparison-live-20261206`** : [comparateur](../src/routes/comparer-soumissions.tsx) trois devis *fournis par le propriétaire*, calcul déterministe des montants et de l'écart, vérifications facultatives par l'utilisateur, impression, sans appel API, compte, stockage ni envoi automatique. Accessible depuis l'accueil et `/conseils`. Aucun devis, licence, assurance ou garantie ne sont *validés par R2F*.
- **Statut de la nouvelle fonctionnalité** : code poussé mais **pas encore livré/certifié sur le site LIVE**. La page ne doit pas être annoncée comme en ligne tant que le domaine public n'affiche pas sa route et le SHA attendu.
- **Production bloquée** : [issue #11](https://github.com/takatakca/r2fca/issues/11), déploiement Coolify GitHub précédent `skipped`; `/health/integration` 503 `unconfigured` dans la dernière recette historique du 5 décembre, aucun lead accepté. Le 6 décembre, `curl` GET sur `r2f.ca/health` et `/health/integration` depuis le conteneur a échoué DNS; la vitrine publique a été observée via un lecteur web, **pas** la connexion technique. Cette limitation ne prouve pas une panne du domaine.
- **Notes Drive conservées** : [relevé R2F signé du 6 décembre](https://docs.google.com/document/d/10plOUVn8u_s8w4oBbt2tDrwWicCN-yDn2Qd7ULrE_CM/edit) dans le dossier privé existant `00 — Opérations TAKATAK` du compte `takatak.ca@gmail.com`. Ne pas écraser l'archive principale; l'alias historique R2F/R2NETTE y est erroné et signalé.
- **Ordre Matt toujours applicable** : aucun achat, aucun contact/envoi externe ou POST de demande sans **oui explicite pour chaque item**, déploiement **LIVE uniquement**, ni pilote ni staging. Les contrôles CI nécessaires ne sont pas un déploiement pilote. Toute correction production requiert cible, version servie et rollback confirmés.
- **Signature de contribution : ChatGPT (GPT-6), 2026-12-06.**

### Prochaine relève exacte
- Dernière étape réussie : fusion PR #12 (SHA main `ee3b1664e8f5ffe78c110b70ef62a04e84a923e5`), avec CI exacte HEAD source verte; nouveau comparateur codé sur branche distincte.
- Tâche en cours : comparateur en [PR #13](https://github.com/takatakca/r2fca/pull/13), contrôler CI du HEAD exact, fusionner si vert et autorisé; le LIVE restera non prouvé sans Coolify et SHA public.
- Fichiers modifiés : `src/lib/quote-comparison.ts`, `src/lib/quote-comparison.test.ts`, `src/routes/comparer-soumissions.tsx`, `src/routes/index.tsx`, `src/routes/conseils.tsx`, `docs/COMPETITIVE_REVIEW_2026-12-06.md`, `WORKLOG.md` et les 5 docs d'état.
- Preuve des vérifications : GitHub PR, main, Actions; Google Drive R2F existant; concurrent SoumissionRenovation.ca via pages publiques et résultats recherchés; homepage R2F via recherche web. Les deux GET santé directs échouent DNS dans le conteneur, donc **pas** de preuve de disponibilité de l'intégration aujourd'hui.
- Dernier commit de code poussé avant les documents : `b7b44e845c316623854dd6d34a506e424f56c2c5`; consulter le HEAD GitHub final de la branche pour le SHA total.
- Blocages connus : ressource Coolify, rollback et secrets privés non disponibles ici; injection de révision et demande réelle TAKATAK non prouvées; approbation Matt par action externe. Les activités d'achat, d'essai et de staging sont exclues.
- **Agent : ChatGPT (GPT-6), 6 décembre 2026.**


## Vérification de la PR #12 (2026-12-06) — ChatGPT (GPT-6)
- PR [#12](https://github.com/takatakca/r2fca/pull/12), code de vérification LIVE GET-only, tests et docs poussés. Run [47614106147](https://github.com/takatakca/r2fca/actions/runs/47614106147) **SUCCESS** sur SHA `4bbe2f6bdbf19849cab96796bbb36b11da026262` : install, TypeScript, tests Vitest et build exécutés et réussis.
- Une ou plusieurs mises à jour **documentaires seules** suivent ce SHA de code vérifié. Consulter le HEAD final de la PR et son propre run CI avant fusion, jamais se baser uniquement sur un run antérieur.
- Vérification de la note privée Google Drive [du 6 décembre](https://docs.google.com/document/d/10plOUVn8u_s8w4oBbt2tDrwWicCN-yDn2Qd7ULrE_CM/edit), révision contenant le lien PR #12; aucun partage externe.
- Déploiement LIVE **non exécuté**. L'hébergement R2F Coolify authentifié n'est pas accessible dans cette session; `/health` et `/health/integration` actuels non mesurés depuis l'environnement. Dernière mesure historique `unconfigured` le 5 décembre; aucune nouvelle soumission de lead.
- Prochaine action exacte : vérifier CI du HEAD final de PR #12, fusionner seulement avec garde-fous et autorisation de publication appropriée; identifier l'app LIVE/rollback, vérifier SHA effectivement servi. **Pas de déploiement staging, achat ni POST/contact client sans oui explicite de Matt par item.**
- Signature : **ChatGPT (GPT-6) — 2026-12-06**.

## Reprise 2026-12-06 — LIVE seul, rapprochement Drive, vérification sans émission
- Agent **ChatGPT (GPT-6)**. Compte Google Drive réellement connecté : `takatak.ca@gmail.com`; note interne dans le dossier privé existant **00 — Opérations TAKATAK** : [Relevé R2F LIVE du 6 décembre](https://docs.google.com/document/d/10plOUVn8u_s8w4oBbt2tDrwWicCN-yDn2Qd7ULrE_CM/edit), contenu relu et non partagé. **Google Drive ≠ OneDrive**; aucun accès OneDrive revendiqué.
- Le vieux fichier Drive maître classe `takatakca/r2fca` comme « Rapide 2 Nette ». **Correction de classification à vérifier** : `r2fca` correspond à **R2F RAPIDE2FIX**, produit de services immobiliers, et `r2neet` à Rapide 2 Nette; ne jamais fusionner leurs tenants/dossiers automatiquement. Archive maître non écrasée.
- `main` vérifié à `1224338367ed493e5dccc72c7c3eab6ed8b9df91`. PR #7, #9, #10 fusionnées; CI main [47590249998](https://github.com/takatakca/r2fca/actions/runs/47590249998) réussie; déploiement [47590342649](https://github.com/takatakca/r2fca/actions/runs/47590342649) `skipped`. [Issue #11](https://github.com/takatakca/r2fca/issues/11) ouverte. PR TAKATAK V1 #163 fermée sans fusion, mais route master `src/app/api/v1/integrations/r2f/leads/route.ts` présente dans `main`.
- Le site d'accueil `https://r2f.ca/` est lisible dans l'outil de recherche web le 2026-12-06. GET `/health` et `/health/integration` non mesurables dans le conteneur (DNS indisponible) et non accessibles dans le lecteur web. La mesure historique du 5 décembre reste **/health 200, /health/integration 503 unconfigured**, sans SHA public ni lead accepté.
- **Nouvelle tâche code** sur branche `docs/r2f-live-readonly-audit-20261206` : `scripts/verify-r2f-live.mjs`, `scripts/verify-r2f-live.test.mjs`, `package.json`, `vitest.config.ts`. Audit à URL fixe `https://r2f.ca`, deux GET seulement, comparaison SHA attendu; refuse de présenter l'état `configured` comme preuve de réception d'un lead. Tests écrits, à vérifier via CI de PR.
- **Règles Matt** : aucun achat ni ressource payante; aucun envoi externe (notamment POST/soumission synthétique, message à prospect/tiers) sans **oui explicite de Matt pour chaque item**; déploiement **LIVE seulement** (pas de staging). Aucune opération externe, aucun achat, aucun POST, aucune publication LIVE déclenchée ici. Commits et notes restent dans les outils de travail autorisés.
- **Bloquants LIVE :** retrouver la ressource R2F Coolify authentifiée, version servie, ancienne image/rollback, activation/autorisation de release et secrets serveur côté système habilité; après accord par item seulement, recette réelle client/tenant. Ne pas extrapoler depuis la CI.
- **Signature de contribution : ChatGPT (GPT-6) — 2026-12-06.**

### État d'exécution de cette session
- Dernière tâche codée : sonde LIVE en lecture seule et tests de sécurité anti-POST (sur branche). Tâche en cours : exact-head CI et documentation/PR.
- Fichiers touchés : `scripts/verify-r2f-live.mjs`, `scripts/verify-r2f-live.test.mjs`, `package.json`, `vitest.config.ts`, `WORKLOG.md`, et les cinq documents `docs/`.
- Dernier commit code connu avant finalisation documentaire : `93268fde2349e3b0d390f6ee906b778217700b3d`. Lire le SHA final via la PR, les notes ne peuvent s'auto-référencer.
- Vérifications : GitHub PR/runs/source master, profil Google Drive, lecture des registres existants, création et relecture de la note Drive, accueil public web; aucun test complet de la nouvelle branche encore prouvé. Tentative `curl` GET live échoue DNS dans conteneur, ne prouve aucune panne globale.
- Déploiement réel : aucun effectué. LIVE inconnu tant que SHA et liaison TAKATAK ne sont pas observés.
- Accès requis sans divulgation : ressource Coolify R2F et droit lecture publication, configuration R2F et master dans les coffres applicatifs, oui de Matt par item pour tout envoi externe.
- PR [#12](https://github.com/takatakca/r2fca/pull/12) créée. Prochaine action exacte : vérifier la CI du HEAD final de la PR; en cas de succès, réconcilier la publication permise avec main et les règles LIVE. Identifier la ressource Coolify R2F authentifiée, puis effectuer la sonde GET-only avec le SHA main. Ne soumettre aucun lead ni message à des tiers sans nouveau oui de Matt par item.



## Recette du 5 décembre 2026 au soir — Codex pour Taktak

Base contrôlée `2537dd6a930cd42a0667018ebb467166d9fe5067`. Code du correctif `d5062968a24c0e91bb0d3250584a73cb260989c0`, [PR #10](https://github.com/takatakca/r2fca/pull/10). La [CI du correctif](https://github.com/takatakca/r2fca/actions/runs/47589843878) a passé TypeScript, 45 tests et le build. Le parcours public a échoué après le clic final, sans référence. La console Coolify accessible à cette session renvoie au login. La prochaine vérification nécessite la ressource R2F authentifiée. Vérifier le SHA de fusion, sa CI et son workflow de publication dans la PR avant reprise.

## Relève courante — 2026-12-05 — Taktak R2F (Codex) @ Work

- Base GitHub `cac918999a27da4ca2c048314aff25d7c9d57b3a` revalidée; PR #7 déjà fusionnée, aucune autre PR ouverte ni chantier R2F retrouvé sur le board foodhubca#105. Claim courant : commentaire `7433239941`.
- Livraison [PR #9](https://github.com/takatakca/r2fca/pull/9), branche `fix/r2f-ci-accessibility-20261205`, SHA de code `3933ea05034b85b6f1ced62e1171a9188070a2dd`. Source : `src/components/Header.test.tsx` et `src/routes/index.tsx`; composant Header inchangé. Les deux échecs initiaux ont été reproduits, puis corrigés sans retirer les assertions d'accessibilité.
- Validation Node 22.23.5 : typecheck, 42/42 tests, build Nitro et diff-check réussis; CI GitHub code `47488324793` verte. Le commit documentaire qui porte ce bloc ne change pas le code; vérifier son propre HEAD/CI dans PR #9 avant fusion.
- Hébergement actuel : GET `https://r2f.ca/health` 200 et `/health/integration` 503 `unconfigured` le 05/12 à 06:20:25 UTC; accueil 200 avec ancienne mention 24 h. Aucune preuve de SHA servi, aucune demande créée, aucune publication effectuée par cette session.
- Action suivante : coordination de la fusion, contrôle CI main, identification de la cible R2F et de son mode de publication; configuration et recette synthétique autorisée avec référence master avant déclarer la prise en charge active. Les anciennes réservations/prérequis d'octobre ci-dessous doivent être revalidés, pas réappliqués automatiquement.

## Relève historique

## Relève de la session 2026-10-24
- **Dernière tâche documentée accomplie:** création du registre d'agents signés, note du 2026-10-24, inventaire de financement/transmission et protocole OneDrive (sur branche PR #7 uniquement).
- **Tâche en cours:** intégrer les notes **déjà présentes** sur OneDrive demandé (`takatak.ca@gmail.com`) **après connexion autorisée**; aucun fichier cloud lu ni modifié actuellement.
- **Fichiers nouveaux:** `docs/AGENT_NOTES/README.md`, `docs/AGENT_NOTES/2026-10-24_CHATGPT_GPT6.md`, `docs/INVESTMENT_AND_CLIENT_HANDOVER.md`, `docs/ONEDRIVE_SYNC_PENDING.md`.
- **Fichiers actualisés:** les cinq documents d'état/relève/décisions/déploiement et `WORKLOG.md`.
- **Dernier commit avant ces mises à jour:** `0137d114840760c19136814b2483a71370d1dcfa` ; lire le SHA final de PR #7 à GitHub après les commits, un fichier ne peut pas contenir son propre SHA final.
- **Vérifications exécutées:** interrogation dépôt/PR/issues/runs GitHub, relecture des docs et de `AGENTS.md`, recherche d'outil OneDrive (absent) et proposition de SharePoint (connexion non confirmée), lecture d'une note TAKATAK dans Library (pas OneDrive).
- **Tests/build:** aucun test ajouté dans cette session; aucun nouveau build ni déploiement. Le dernier run CI vérifié PR #7 `38954161556` a échoué avant le premier step (`runner_id=0`).
- **Bloquants:** OneDrive absent, runner GitHub #8, backend maître TAKATAK V1 PR #163 non fusionnable et réservé au coordinateur, infrastructure et secrets R2F non vérifiés.
- **Statut réel:** docs poussés GitHub PR #7, `main` inchangé; aucun fichier OneDrive transféré, aucun déploiement R2F prouvé.
- **Prochaine action exacte:** connecter le bon OneDrive, lire l'arborescence et les notes existantes, comparer avec `docs/AGENT_NOTES` avant toute modification; en parallèle débloquer GitHub Actions, vérifier typecheck/test/build, obtenir autorisations/backend et preuve de service R2F avant fusion/déploiement. Ne jamais divulguer de secrets.
- **Signature:** ChatGPT (GPT-6), 2026-10-24. Note documentaire, pas approbation d'investissement ni attestation légale.

## Relève historique, toujours pertinente

## Dernière tâche terminée et dernière tâche en cours
- Dernière tâche fusionnée et prouvée sur `main` : PR #6, sitemap/indexation. `main` SHA : `5620704c9406a2bbecf66f9d67dd24dd52e3b3c6`. CI verte `38624978335`.
- En cours sur PR [#7](https://github.com/takatakca/r2fca/pull/7) : R2F-015 (intake signé, réessais, confidentialité), R2F-017 (copie et liens corrects), R2F-018 (minimisation attribution), R2F-019 (confirmation fidèle); R2F-016 (runner CI) demeure bloqué.
- Branche actuelle : `feat/r2f-secure-intake-and-ux`. Dernier SHA **code** poussé avant ce commit documentaire : `9b5220f47254be53495c8b563f01a97681c04a02`; le SHA complet de HEAD après documentation doit être lu via `git rev-parse HEAD` ou GitHub, car un fichier ne peut s'auto-référencer à son propre hash. **PR non fusionnée**.

## Fichiers modifiés dans cette session
- `src/lib/takatak/r2f-input.ts` — `sanitizeAttributionSearch`, `sanitizeReferrerOrigin` et assainissement des attributions nouvelles/anciennes.
- `src/components/LeadForm.tsx` — filtrage de campagne et origine référente dans la demande réelle.
- `src/lib/takatak/r2f-input.test.ts` — couverture des paramètres et données sensibles.
- `src/routes/confirmation.tsx` — distinction entre reçu conservé localement et statut backend authentifié.
- `src/test/public-claims.test.ts` — régression de la confirmation honnête.
- `WORKLOG.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/AGENT_HANDOFF.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md` — état de relève.

## Vérifications effectuées
- Repo, branches, PR, issues, commits et GitHub Actions interrogés par connecteur; `AGENTS.md`, ce handoff, file des tâches et WORKLOG lus.
- [Run 38953920976](https://github.com/takatakca/r2fca/actions/runs/38953920976) : terminé en échec avant attribution du runner (`runner_id=0`, `steps=[]`). Plusieurs autres runs du 16 octobre identiques. Ne **pas** interpréter cela comme un résultat de tests.
- Pas de `npm install`, `npm run typecheck`, `npm test`, `npm run build` sur cette branche : conteneur sans accès DNS GitHub/npm, runner GitHub jamais lancé. Revue logique du code, tests écrits et commits poussés seulement.
- `getent ahostsv4 r2f.ca`, `curl -4 -I https://r2f.ca/health`, `git ls-remote https://github.com/takatakca/r2fca.git HEAD` : échec DNS dans le conteneur. Cette limitation n'autorise aucune conclusion sur la disponibilité globale des sites.

## Blocages et accès nécessaires
1. [GitHub issue #8](https://github.com/takatakca/r2fca/issues/8): contrôler Settings → Actions (autorisations/runner), facture/budget/quota Actions du dépôt privé et éventuelles restrictions d'organisation ; faire débloquer le runner avant nouvelle relance.
2. [TAKATAK V1 PR #163](https://github.com/takatakca/takatak-v1/pull/163) est ouverte et non fusionnable; la règle de contrôle des releases du WORKLOG de TAKATAK V1 réserve toute fusion et mise en production au coordonnateur désigné. **Ne pas contourner**.
3. Application R2F officielle sur Coolify/Contabo ou hébergement retenu, domaine DNS/TLS, port, secret webhook/token, image et rollback : **pas prouvés**.
4. Serveur seul : `TAKATAK_R2F_API_ORIGIN`, `TAKATAK_R2F_INTEGRATION_ID`, `TAKATAK_R2F_INTAKE_SECRET`; aucune valeur réelle dans git.
5. Auth TAKATAK, consultation autorisée tenant, pièces jointes, dossiers de partenaires et intégration QMAPS/FLEXS restent à développer selon architecture.

## Statut réel du déploiement
- `main` inchangé, dernier build vert connu de la version fusionnée; workflow Coolify toujours `skipped` faute d'activation autorisée. **Pas de preuve de production R2F**.
- PR #7 code seulement : aucun test complet réussi, aucune fusion, aucun déploiement.

## Prochaine action exacte pour l'agent suivant
1. Lire `AGENTS.md`, `WORKLOG.md`, ce fichier, ouvrir PR #7 et issue #8 ; relire la dernière tête du dépôt pour détecter toute contribution simultanée.
2. Corriger l'attribution GitHub-hosted runner via compte/orga/billing Actions, puis lancer la CI du SHA **actuel** : `npm install --legacy-peer-deps && npm run typecheck && npm test && npm run build`.
3. Si tests échouent, lire les traces réelles et corriger la PR avant de demander/finaliser la fusion; ne pas forcer.
4. Continuer les travaux indépendants sécurité et accessibilité sans publier de fausses fonctions ni perdre la séparation R2F/TAKATAK.
5. Après validation, une fois cible R2F vérifiée et backend master approuvé/configuré, déployer la version autorisée, vérifier `/health`, `/health/integration`, TLS, SHA réellement servi et réception consultable d'un lead synthétique côté TAKATAK, puis documenter le rollback.



## Nouvelle directive Matt — 2026-12-07 (sitewide + Loi 25)
La directive de langue FR/EN/ES, pop-up d'inscription nouveau client, bulle d'aide mobile et Loi 25 est consignée dans [SITEWIDE_DIRECTIVES_2026-12-07.md](./SITEWIDE_DIRECTIVES_2026-12-07.md) et la file R2F-026 à R2F-029. Branche documentaire : `docs/r2f-sitewide-directives-20261207`. Le site public a été lu en français; Header source ne présente pas de sélecteur trilingue, LeadForm ne propose que FR/EN, aucune route de confidentialité/inscription n'a été trouvée par recherche ciblée, et aucun montant de rabais n'a été trouvé. Le lien « Aide » de navigation ne prouve pas une bulle flottante. Vérification visuelle mobile non effectuée. **Ne pas inventer d'offre ni de formulaire d'inscription.** La Loi 25 n'est pas certifiée; les informations d'entreprise, coordonnées du responsable, finalités, durées et sous-traitants doivent être confirmés avant publication d'une politique juridique. Aucun déploiement ni changement de production.


## Rotation 10:49 — 2026-12-07
Code poussé PR #15 : Header FR/EN/ES avec préférence locale et navigateur (a9964b586cc3); attribution LeadForm refusée par défaut (46c006684791); retrait des liens Google Fonts du root (a999e7778ee2); préférences globales et lien aide non superposé en flux (21d1ea186278). CI non certifiée, aucun LIVE. Reste : traductions parcours, audit capture attribution en amont et réessais, tests consentement/retrait, politique FR/EN et droits serveur, vraie bulle mobile, Auth et popup sans montant inventé. Issue #11 ouverte, cible Coolify/rollback non vérifiés. Aucune fusion ni envoi. Prochaine action : auditer r2f-input et capture attribution, ajouter tests puis vérifier CI exacte. Loi 25 non certifiée.

## Rotation 11:09 — 2026-12-07
Capture et lecture attribution conditionnées au consentement explicite (7ed36ebc6d9e); réessai avec attribution bloqué après retrait pour préserver idempotence (4ca49aa90f11); purge immédiate sessionStorage (6edb7f24b18c); deux tests de régression et adaptation des tests existants (6af1081f97c0). Tests non exécutés ici. Reste audit serveur, retrait inter-onglets et requêtes déjà parties, traduction parcours, politique FR/EN et droits, mobile, Auth, CI et LIVE. Drive lecture HTTP 429 quota; dernière note 10:49 relue dans fil, synchronisation à réessayer. Aucune fusion ni déploiement ni envoi. Loi 25 non certifiée.

## Rotation 11:26 — 2026-12-07
CI SHA 11d562b : run 47863147797, 55/57, deux échecs Header.test.tsx (locale navigateur EN, assertions FR), troisième non confirmé. Correctif tests locale déterministe + persistance ES 2f9c2c06a234; synchronisation retrait inter-onglets 9d9e4a6a1708; serveur refuse toute attribution facultative tant que contrat maître sans preuve de consentement dédiée 97dea01b6ef5 (choix conservateur, marketing attribution indisponible même après opt-in). Reste tests serveur/inter-onglets, CI exacte, traductions formulaire, politique FR/EN/ES et droits serveur, mobile, Auth/popup, issue #11 ouverte, Coolify non vérifié. Aucun LIVE, fusion ou envoi. Loi 25 non certifiée.

## Rotation 11:45 — 2026-12-07
CI 300b1bc5cd03 certifiée run 47866660147 success, 58/58, 12 fichiers, Header 3/3, build OK. Extraction de la purge attribution serveur 41ab089d566e, raccordement d0e0675c0acf, deux cas de test 73532cb9d233 (non exécutés à ce stade). Reste tests inter-onglets, traductions formulaire, politique FR/EN/ES, droits serveur, mobile, Auth/popup, Coolify issue #11, CI nouvelle et LIVE. Aucune fusion, aucun envoi, Loi 25 non certifiée.

## Rotation 12:09 — 2026-12-07
CI 307520601d2d certifiée run 47870556076 success, 60/60, 13 fichiers, build OK, tests serveur 2/2. Extraction abonnement consentement inter-onglets 2c22caff927a, raccordement root 3468d40c2453, test retrait distant/clear/désabonnement 1ccc3c8c295d (événement simulé, CI non encore certifiée). Reste traductions formulaire, politique FR/EN/ES et droits fonctionnels, test navigateur réel, Coolify issue #11 et LIVE. Aucune fusion ni envoi. Loi 25 non certifiée.

## Rotation 12:43 — 2026-12-07
Drive 12:09 relu. CI e874590fb454 run 47875373057 failure avant tests: npm E404 @typescript-eslint/types 8.75.0; relance acceptée. Dernière CI certifiée 60/60. Politique préliminaire FR/EN/ES globale et indications de contact Pierre Lévesque 6f58b873f86e; traduction partielle titres, champs, consentements et navigation LeadForm 06fc90f99ea7. Reste options/catégories, erreurs, résumé, contrat langue ES, tests, politique complète (rétention, destinataires, coordonnées vérifiées), droits serveur et Coolify #11/LIVE. Aucun envoi ni fusion. Loi 25 non certifiée.

## Rotation 13:04 — 2026-12-07
Lecture directe des commits complets 307520601d2d, e874590fb454 et 6b68cabfc8b1 réussie; CI 47870556076 success 60/60, relance 47875373057 success 61/61, 47882380457 success 61/61 et build OK. Issue #11 ouverte. Contrat local preferredLanguage fr/en uniquement, ES maître non confirmé; aucune modification du contrat. Traduction options stables et résumé partiel fcc58a456213, CI à vérifier. Reste catégories, erreurs, politique complète, droits serveur, Coolify/LIVE. Drive lecture 429 quota, synchronisation à réessayer. Aucun envoi ni fusion.

## Rotation 13:49 — 2026-12-07
PR #15 branche docs/r2f-sitewide-directives-20261207, main 3c2b110059ca, comparaison ahead 74/behind 0 avant modifications. CI ef73527b201d run 47886462963 failure typecheck TS2345 quatre erreurs string|undefined LeadForm. Correctif et traduction 16 catégories, erreurs et résumé a54bdbe979e5 sur branche PR; CI à vérifier. Drive 13:04 relu. Contrat maître ES non vérifié, politique complète et droits serveur non implémentés, Coolify/LIVE non certifiés. Aucun envoi ni fusion.

## Rotation 14:23 — 2026-12-07
CI 22ee0ff0871c sur branche PR #15 certifiée run 47895214082 success 61/61, 13 fichiers, build OK. Contrat maître takatak-v1 SHA 75a033bdd99e, src/lib/integrations/r2f/types.ts et validation.ts lus: fr/en seulement, ES rejeté; aucune modification unilatérale. Défaut OptionGrid affichait valeur FR et clé traduite; corrigé 3dc73b3ce445, trois tests des deux premières étapes FR/EN/ES ajoutés fad21dbe824b, CI non certifiée. Issue #11 ouverte. Reste contrat coordonné ES, parcours complet, politique et droits serveur, popup, aide mobile, Coolify/LIVE. Aucun envoi ni fusion.

## Rotation 16:20 — 2026-12-07
Notes GitHub/Drive relues. PR #15 tête initiale 3ca426fc5973; comparaison a54bdbe979e5→3ca426fc5973 ahead 15 behind 0, ancêtre confirmé. CI 47900617973 startup_failure, zéro job, relance refusée HTTP 403 This workflow run cannot be retried; cause infrastructure exacte inconnue. Dernière CI certifiée 61/61. Correction affichage catégories et aide formulaire c248064c54b9; trois tests étendus aux huit étapes sans envoi 59646790179f, non exécutés. Contrat maître ES toujours incompatible, coordination restante. Loi 25, popup, aide mobile, concurrent actualisé, Coolify/LIVE non certifiés. Aucun envoi ni fusion. Prochaine étape CI du nouveau HEAD et correction éventuelle des tests, coordination maître.

## Rotation 16:48 — 2026-12-07
Notes GitHub et Drive relues (16:20 confirmé). CI cba7bf2cd066 run 47924310543 job 146995412235: build/typecheck OK, 63/64 tests, 12/13 fichiers, LeadForm 4/4 (trois parcours huit étapes FR/EN/ES sans envoi et retry). Unique échec app-routing.test.tsx:57 attend FR avec navigateur EN. Correctif isolation locale cd549af060e2 poussé, CI nouvelle à vérifier. Coordination maître ouverte https://github.com/takatakca/takatak-v1/issues/538 (compatibilité ES, aucun changement contrat ni déploiement). Reste CI verte, coordination effective, politique/droits Loi 25, popup, aide mobile, concurrent actualisé, Coolify/LIVE. Aucun envoi ni fusion. Prochaine étape certifier CI du nouveau HEAD, inspecter contrat maître et dépendances avec issue #538.

## Rotation 17:39 — 2026-12-07
Rattrapage de la rotation 17:16 : CI c392ad877cdfc9d3c5504764cc639e634620a4c7 run 47927159328 success, 64/64 tests, 13/13 fichiers, LeadForm 4/4. Contrat maître main relu : types et validation fr/en seulement, store transmet la langue; issue #538 ouverte. Root politique préliminaire FR/EN/ES, Pierre Lévesque, retrait suivi présent; droits serveur accès/rectification/suppression absents, aide flottante absente. Concurrent non certifié, Coolify/LIVE non certifiés. Aucun merge, déploiement ni courriel. Prochaine étape registre agents maître, coordination #538, droits serveur tenant-scoped PostgreSQL.

## Complément 17:39 — 2026-12-07
Registre foodhubca #105 lu (12 derniers commentaires); coordination maître #538 commentaire 7498401469 et registre PAUSED 7498402146 publiés. Concurrent actualisé via pages officielles indexées https://soumissionrenovation.ca/fr/accueil ; https://soumissionrenovation.ca/fr/service/entrepreneurs-renovation ; https://soumissionrenovation.ca/fr/garantie-des-travaux : jusqu'à trois devis gratuits, formulaire annoncé <5 min, mise en relation annoncée 48h, licences/assurances et réputation vérifiées, garantie conditionnelle jusqu'à 20 000 CAD. Cibles R2F : comparateur LIVE, suivi délais, validation professionnels, QMAPS, assistance; aucune promesse de garantie sans approbation. Pas de recette concurrente transactionnelle. Droits serveur, contrat ES, popup, mobile, Coolify/LIVE non implémentés ou non certifiés. Prochaine étape coordination active maître et recherche API droits existante; aucun merge/deploy/envoi.

## Rotation 18:52 — 2026-12-07
Rattrapage 17:59/18:25 : CI cbb50fb457b4eb20f5c5e457868d945c96b72efa run 47936537496 success; dernier décompte détaillé 64/64 sur c392ad87. PrivacyManagerView, privacy/page et data-deletion/page maître lus intégralement précédemment : demandes par courriel, incohérence mailto suppression. Inspection bridge SEO à 53fef8c6 : getSeoWorkspaceExportPage exige client_scoped, view_dashboard, view_reports; getSeoDeletionReceipts exige manage_integrations et view_dashboard; callSeo signe tenant actif et profile serveur, allowlist chemins, no-store, redirect error, timeout 7s. Exports SEO non transactionnels, reçus opérationnels uniquement, non réutilisables comme preuve Loi25 R2F. Route export identifiée src/app/api/seo/workspace/export/[collection]/route.ts, lecture intégrale restante. Aucun code fonctionnel ajouté. Reste contrat identité sujet R2F, API maître, PostgreSQL, tests, ES #538, popup, aide mobile, LIVE. Aucun merge/deploy/envoi.

## Reprise — CI 47948566505
CI 16b26a5828e06ecca7d159b35199ca26392ab8b5 success, décompte détaillé non relu. Route maître src/app/api/seo/workspace/export/[collection]/route.ts lue intégralement à 53fef8c6 : collections allowlist, offset borné, bridge autorisé, 403/503/404, JSON attachment private no-store nosniff. Ne couvre pas les droits individuels R2F. Aucun code applicatif ni test PostgreSQL ajouté. Prochaine étape : contrat identité sujet R2F et API maître dédiée, puis persistance et tests. Aucun merge/deploy/envoi.

## Reprise 2026-12-08 — développement Loi 25 (PR #16 / master PR #544)
Code applicatif ajouté sur PR #16, branche feat/r2f-privacy-client-20261208, HEAD 2b7171191ae154170ee4b12c9ff028e5b084672c : page /confidentialite FR/EN/ES, formulaire email OTP, server functions signées côté serveur, lien depuis la politique sitewide, preferredLanguage es dans le formulaire de lead, bulle d'aide discrète globalement (bottom 5rem, contact/téléphone) et test de composant. CI R2F run 47996886368 en cours; run précédent 47996497105 a échoué sur typecheck JSON serialization, correctif appliqué, nouvelle certification attendue.
Dépendance maître TAKATAK PR #544, branche feat/r2f-privacy-rights-20261208 : endpoint POST /api/v1/integrations/r2f/privacy, SMTP email OTP uniquement (5 min, 3/heure, 5 essais, HMAC, challenge à usage unique), ledger PostgreSQL tenant-scoped (challenge/request/event), accès aux leads R2F jusqu'à 500 lignes, retrait consentement marketing écrit dans metadata, rectification/suppression en file avec référence + notification + AuditLog. Contrat preferredLanguage accepte désormais es. Migration source-only, jamais appliquée à staging/prod. CI maître run 47996842311 en attente/queued à la dernière lecture; typecheck précédent success, tests DB non encore certifiés.
Limites non négociables : OTP vérifie contrôle de la boîte courriel, pas une identité gouvernementale; dossiers téléphone-seulement non couverts. Export accès au-delà de 500 en manuel. Rectification/suppression enregistrées mais pas encore traitées par un workflow opérateur. Politique de conservation/destinataires et interface de traitement staff restent à faire. SMTP et secrets R2F non vérifiés en runtime; API reste désactivée par défaut. Aucun POST client, envoi OTP client, migration réelle, merge ou déploiement.
Pop-up d'inscription non implémenté : /connexion est explicitement une page d'accès professionnel en préparation, sans création de compte; aucun endpoint client d'inscription et aucun montant de rabais dans les notes. Ne pas inventer de montant ni simuler une inscription. Bulle d'aide ajoutée mais positionnement mobile réel non testé sur appareil. Coolify issue #11 et production LIVE non certifiés. Concurrent SoumissionRenovation.ca analysé sur ses pages officielles lors de la rotation 17:39, parité R2F encore à démontrer.
Prochaine étape exacte : certifier CI R2F #16 et CI master #544, corriger les échecs, ajouter le workflow staff + rétention/destinataires, vérifier les secrets SMTP et intégration côté propriétaire, compléter politique, puis autorisation distincte pour merge/migration/deploy. Pas d'email TERMINÉ tant que 100% LIVE n'est pas certifié.

## Mise à jour 00:28 EST — 2026-12-08
PR #16 (R2F) HEAD 5eab0e87bb7c4ef48c3aca9086999c0732341ea1 : CI 47997350189 SUCCESS, build + typecheck PASS, 14/14 fichiers, 68/68 tests. Le test HelpBubble a été corrigé (fermeture du panneau sélectionnée distinctement du bouton toggle). La page /confidentialite FR/EN/ES, transport HMAC serveur, demande OTP et bulle d'aide globale sont dans cette PR draft; aucune mise en prod.
PR maître #544 (takatak-v1) HEAD d4705040182c02a4d3c57e1b5a74a96c4bbf4184 : API privacy OTP/accès/retrait consentement et ledger PostgreSQL; ajout workflow staff dashboard /dashboard/r2f-privacy, GET/PATCH tenant-scoped avec permission manage_integrations, historique AuditLog/notifications, statuts received/processing/fulfilled/rejected. CI 47997633706 encore queued à 00:28 EST; CI précédente 47996289427 a échoué uniquement Security Advisor avant que RLS soit ajouté aux trois tables privées; ne pas la compter comme verte. Migration source-only.
Tests PostgreSQL ajoutés pour challenge usage unique, persistance request/events, tenant isolation, status processing et retrait marketing. Exécution sur base éphémère en attente de CI latest. Master route email OTP utilise SMTP uniquement; pas de Resend/SendGrid. Access export R2F leads <=500; plus large reste pending. Rectification/suppression sont mises en file et le dashboard staff permet le traitement manuel avec confirmation, pas de suppression automatique. Email OTP = possession mailbox seulement; téléphone-seulement / preuve identité renforcée restent hors périmètre.
Reste: CI master latest + test PostgreSQL, config owner SMTP/integration secrets (non lus), test live du formulaire, politique conservation/destinataires et périmètre complet des données, popup inscription (connexion pro en préparation, aucun endpoint client et aucun montant de rabais), vérification mobile réelle, Coolify issue #11 et LIVE. r2f.ca /health, /health/integration et /confidentialite non accessibles via navigateur web dans cette session; issue #11 demeure ouverte avec ancien 503 unconfigured (5 Dec). Aucun merge, migration hébergée, déploiement ou email TERMINÉ.
Prochaine action: certifier CI master #544 head d4705040 et son test PostgreSQL, corriger tout échec, puis demander les actions propriétaire nécessaires pour SMTP/secrets, migration et publication.

## Certification CI R2F — 00:28 EST, 2026-12-08
PR #16 HEAD 7260768550b8357a554276986da3d598e1743b36 — GitHub Actions 47998191777 SUCCESS. Build/typed route generation PASS, TypeScript PASS, 14/14 test files PASS, 68/68 tests PASS. HelpBubble FR/EN/ES tests 4/4; privacy validation/OTP hashing tests 2/2. Page /confidentialite copy/contact link updated; no live API call was made.
PR maître #544 HEAD 4d93e372ff187bd3c56391898457d6672274d09f — latest CI still not returned; older master runs remained queued, and the only completed failure was Security Advisor on an earlier head before RLS was added. New migration/DB tests, staff dashboard and trusted-origin API have not been certified yet. Master runtime not deployed; OTP service disabled until owner sets SMTP and integration variables.
Site production: web access to https://r2f.ca/health, /health/integration and /confidentialite returned Internal Error; issue #11 open and last recorded health/integration state was HTTP 503 integration: unconfigured. No Coolify access/deployment evidence. No customer email, merge, hosted migration or deployment.
Remaining: master CI/PostgreSQL run; verify R2F Auth vs email-mailbox OTP requirement (current flow proves mailbox control only); operator processing review and deletion/rectification execution; retention/recipients/contact coordinates; full data inventory and >500 export pagination; customer signup endpoint and approved discount (none in notes); actual mobile device validation; Coolify + LIVE; owner authorization for release. No TERMINÉ email.
