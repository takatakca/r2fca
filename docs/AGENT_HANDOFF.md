# AGENT_HANDOFF — R2F RAPIDE2FIX

**Mis à jour :** 2026-10-14 (America/Toronto)  
**Dépôt :** `takatakca/r2fca` (privé), branche publication `main`  
**Branche active :** `feat/r2f-lead-hardening-handoff`

## Dernier état vérifié à la reprise
- `main` SHA: `37de68645b28ef3a329444f8e201367da159dec9`.
- PR R2F #1, #2, #3: toutes fusionnées; aucune PR R2F ouverte au lancement.
- Dernière CI principale : succès (`R2F CI` typecheck, tests, build).
- `R2F Coolify deploy`: ignorer/skipped, NON déployé.
- Dépendance `takatak-v1#163`: ouverte, donc l'intake master n'est pas confirmé déployé.

## Dernière tâche terminée et modifications dans cette branche
- Corrections en cours : validation du code postal complet + numéro utilisable dans le contrat serveur; validation côté client du code postal, téléphone et courriel; conservation de l'attribution entre la page d'accueil et la demande; confirmation de réception conditionnée à une référence acceptée par le parcours navigateur, avec affichage de secours.
- Fichiers code : `src/lib/takatak/r2f-input.ts`, `src/lib/takatak/r2f-input.test.ts`, `src/lib/takatak/r2f-contract.ts`, `src/components/LeadForm.tsx`, `src/routes/index.tsx`, `src/routes/confirmation.tsx`.
- Fichiers docs : `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/AGENT_HANDOFF.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`; `WORKLOG.md` et README/AGENTS selon besoin.

## Tâche actuellement en cours
**R2F-001 / R2F-002** — Finaliser le durcissement de l'envoi et la documentation; vérifier le dernier commit en CI, réparer les erreurs éventuellement signalées, ouvrir et fusionner la PR de cette branche dans `main` seulement après vérification verte.

## Dernier commit poussé
- Référence de départ fiable : `main@37de68645b28ef3a329444f8e201367da159dec9`.
- Les SHA de branche évoluent à mesure des commits; récupérer le HEAD exact par `git rev-parse HEAD` ou l'API GitHub. Inscrire le SHA final après fusion (ne jamais inventer).
- Dernier lot poussé avant ce fichier : `36dd7973110997de2370029b6e83fa1dadfe354e` (création de `docs/DEPLOYMENT.md`).

## Vérifications exécutées / à exécuter
- Exécutées : inspection du dépôt et de son arbre, dernier HEAD, GitHub Actions, PR/Issues, AGENTS.md, WORKLOG.md, docs d'intégration, routes et formulaire; vérification que TAKATAK #163 reste ouvert.
- En attente sur **cette branche** : GitHub `R2F CI` (`npm run typecheck`, `npm test`, `npm run build`).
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
2. Vérifier le HEAD `feat/r2f-lead-hardening-handoff`, inspecter les logs `R2F CI`, corriger toute erreur.
3. Fusionner le durcissement dans `main` avec SHA attendue; noter CI finale + SHA fusion.
4. Chercher les nouvelles tâches P0/P1 indépendantes; ne pas forcer la dépendance TAKATAK master ni activer les secrets/déploiement sans cible confirmée.
5. Réécrire ce fichier et `WORKLOG.md` avec la vérité actuelle avant la fin de session.

**Ne pas confondre « code fusionné et CI verte » avec « site en production ».**
