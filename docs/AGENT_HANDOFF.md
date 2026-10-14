# AGENT_HANDOFF — R2F RAPIDE2FIX

**Mis à jour :** 2026-10-14 (America/Toronto)  
**Dépôt :** `takatakca/r2fca` (privé), branche publication `main`  
**Branche active :** `main` — PR #4, #5 et #6 fusionnées le 2026-10-14

## Dernier état vérifié à la reprise
- Ancien `main` SHA: `37de68645b28ef3a329444f8e201367da159dec9`.
- Dernière fusion code sur `main` : `9d55f3fdfe2ad24e949a422a39eca2cdde899a79` (PR #6).
- PR R2F #1, #2, #3, #4, #5 et #6 : fusionnées.
- Dernière CI principale : succès (`R2F CI` typecheck, tests, build).
- `R2F Coolify deploy`: ignorer/skipped, NON déployé.
- Dépendance `takatak-v1#163`: ouverte, donc l'intake master n'est pas confirmé déployé.

## Dernière tâche terminée et fichiers modifiés
- **PR #6 (terminée)** : `public/sitemap.xml`, `public/robots.txt`, `src/routes/connexion.tsx`, `src/test/search-index.test.ts` pour référencement des vraies routes publiques et noindex des parcours non activés; CI PR verte.
- **PR #5 (terminée)** : navigation des catégories/problèmes/villes et du pied de page vers le formulaire avec contexte présélectionné, récupération unique du brouillon, tests Vitest. Fichiers : `src/routes/index.tsx`, `src/components/Footer.tsx`, `src/components/LeadForm.tsx`, `src/lib/takatak/r2f-input.ts`, `src/lib/takatak/r2f-input.test.ts`.
- Corrections terminées : validation du code postal complet + numéro utilisable dans le contrat serveur; validation côté client du code postal, téléphone et courriel; conservation de l'attribution entre la page d'accueil et la demande; confirmation de réception conditionnée à une référence acceptée par le parcours navigateur, avec affichage de secours.
- Fichiers code : `src/lib/takatak/r2f-input.ts`, `src/lib/takatak/r2f-input.test.ts`, `src/lib/takatak/r2f-contract.ts`, `src/components/LeadForm.tsx`, `src/routes/index.tsx`, `src/routes/confirmation.tsx`.
- Fichiers docs : `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/AGENT_HANDOFF.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`; `WORKLOG.md` et README/AGENTS selon besoin.

## Tâche actuellement en cours
**R2F-003 et R2F-004 sont bloquées** (master TAKATAK/production). Tâche indépendante suivante : R2F-006, concevoir un accès au suivi des demandes via l'API TAKATAK autorisée et valider les entitlements, sans créer de base client R2F. Également examiner R2F-011 (accessibilité/SEO) et R2F-012 (sécurité).

## Dernier commit poussé
- Référence de départ fiable : `main@37de68645b28ef3a329444f8e201367da159dec9`.
- Dernier commit code fusionné : `7ef9499208c8e34b80fb4aa1b5f79458074b1f6b`. Une synchronisation documentaire ultérieure constitue un nouveau HEAD; toujours relire `main` avant de reprendre.
- Dernière PR fusionnée : https://github.com/takatakca/r2fca/pull/6 ; tests de PR verts sur `8f464521664703ceb180f1de24a02b037f096041`.

## Vérifications exécutées / à exécuter
- Exécutées : inspection du dépôt et de son arbre, dernier HEAD, GitHub Actions, PR/Issues, AGENTS.md, WORKLOG.md, docs d'intégration, routes et formulaire; vérification que TAKATAK #163 reste ouvert.
- GitHub CI sur PR #4, #5 et #6 : succès (typecheck, Vitest, build). CI `main` après PR #4 et synchronisation précédente : succès. Résultat `main` après PR #6 : vérifier le run correspondant avant d'affirmer la publication.
- Ne pas présenter une vérification comme réussie tant que le job correspondant ne l'a pas confirmé.

## Problèmes et blocages connus
1. `takatak-v1#163` non fusionnée; aucune connexion réelle R2F→TAKATAK prouvée en production.
2. Hébergement et domaine `r2f.ca` non confirmés : cible Coolify/MochaHost/autre, DNS, TLS, URL publique et permission d'exploitation manquants.
3. Secrets runtime HMAC absents du dépôt par conception; habilitation métier requise pour configurer les deux extrémités.
4. Connexion pro, pièces jointes, QMAPS/FLEXS, conditions légales et traduction anglaise non complétées.
5. Une référence de session navigateur confirme seulement le parcours client local; elle ne remplace pas la vérification côté serveur pour une future page « état de demande ».

## Statut réel du déploiement
**Aucun déploiement public R2F vérifié.** Dockerfile et workflow Coolify sont préparés, mais la variable `R2F_COOLIFY_ENABLED` doit rester désactivée jusqu'à provisionnement et tests.

## Accès nécessaires (ne jamais publier les valeurs)
- Accès lecture/écriture GitHub au dépôt R2F.
- App/serveur R2F identifié et autorisé, configuration DNS/TLS.
- Secret et identifiant dédiés à l'intake R2F du serveur TAKATAK V1, origine HTTPS.
- Webhook/token Coolify dédiés à R2F seulement si cet hébergeur est officiellement retenu.
- Référence de rollback et traces de déploiement.

## Prochaine action exacte
1. Lire `AGENTS.md`, ce fichier, `WORKLOG.md`, `docs/TASK_QUEUE.md` et la PR ouverte s'il y en a.
2. Vérifier le HEAD `main` et le résultat du dernier run `R2F CI` après la PR #6; corriger toute régression détectée.
3. Continuer une tâche indépendante de la file, en priorité cadrer une API de suivi sécurisée TAKATAK ou qualité/SEO sans fabriquer de données.
4. Ne pas forcer la dépendance TAKATAK master ni activer les secrets/déploiement sans cible R2F confirmée.
5. Mettre à jour ce fichier, `WORKLOG.md` et les cinq documents avec les SHA/CI/URL effectivement observés.

**Ne pas confondre « code fusionné et CI verte » avec « site en production ».**
