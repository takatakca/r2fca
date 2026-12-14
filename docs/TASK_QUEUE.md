# R2F.CA — File d'exécution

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


## Exécution après fusion — 2026-12-06
| ID | État vérifié | Critère restant |
| --- | --- | --- |
| R2F-022 | **Fusionné main — PR #12** | Sonde de la vraie révision LIVE, hébergement authentifié et statut d'intégration |
| R2F-024 | **Fusionné main — PR #13** | Vérifier réellement la route `/comparer-soumissions` sur la version LIVE; pas de fausse certification d'entrepreneurs |
| R2F-025 | **Analyse terminée d'un concurrent unique** | Suivi ultérieur de la vraie mise en relation, vérification/licences et garanties contractuelles distinctes |
| R2F-004/005 | **Bloqué production / propriétaire, issue #11** | Resource Coolify R2F, secrets runtime, rollback, SHA public, intégration configurée et demande acceptée tenant-scoped avec accord item |
| R2F-006/007/008/010 | **À réaliser via TAKATAK et autorisations** | Dossier privé/auth/exports, pièces jointes et dispatch partenaires via contrats d'API validés; ne pas simuler |
| R2F-021 | **Dossier investisseur préliminaire** | Preuves juridiques, financières et opérationnelles validées par détenteur compétent |

CI code source PR #13 [47668625078](https://github.com/takatakca/r2fca/actions/runs/47668625078) verte. CI `main` post-fusion [47668766037](https://github.com/takatakca/r2fca/actions/runs/47668766037) **réussie**; CD Coolify [47668866315](https://github.com/takatakca/r2fca/actions/runs/47668866315) **ignoré**. Pas de publication LIVE prouvée. **Aucun achat, aucun envoi externe sans oui de Matt par item; LIVE seulement.**


## Finalisation en cours — 2026-12-06, ChatGPT (GPT-6)
| ID | Priorité | État factuel | Prochaine condition |
| --- | --- | --- | --- |
| R2F-022 | P1 | **Code fusionné** en PR #12, CI exacte verte | Audit GET-only de la vraie version LIVE toujours à exécuter avec la cible résoluble et le SHA effectivement publié |
| R2F-024 | P1 | **Code poussé en branche, pas LIVE** | Comparateur de devis du client, trois montants, écarts, contrôles déclaratifs, impression; CI de la PR à vérifier puis publication autorisée |
| R2F-025 | P1 | **Analyse documentée** | Un concurrent direct SoumissionRenovation.ca; ses trois devis/contrôle des licences/garantie **ne sont pas des services R2F activés** |
| R2F-004/005 | P0 | **Bloqué côté propriétaire/hébergement** | Identifier l'app Coolify R2F, SHA servi, rollback, secrets R2F + maître, approbations item par item et preuve d'un lead accepté dans le bon tenant avant clôture #11 |
| R2F-006/007/008/010 | P1 | **Fonctions de dossiers/partenaires non activées** | Auth TAKATAK, suivi du dossier tenant, fichiers, dispatch QMAPS/FLEXS par APIs autorisées; ne pas inventer des intégrations |
| R2F-021 | P1 | **Financement/passation préparés, non certifiés** | Dossier client exportable seulement avec droits server-side et contrats/actifs vérifiés |

Aucun achat, aucune transmission externe ni formulaire POST sans oui spécifique de Matt. **LIVE uniquement**, pas de staging/pilote. Les branches GitHub ne sont pas des productions.


## Priorités courantes — 2026-12-06, ChatGPT (GPT-6)
| ID | Priorité | État | Critère de réussite |
| --- | --- | --- | --- |
| R2F-022 | P1 | Code poussé sur branche; CI/PR à vérifier | Sondes LIVE en lecture seule, exactement deux GET `https://r2f.ca/health` et `/health/integration`, comparer SHA servi, tests anti-POST; aucune recette client sans autorisation Matt par item |
| R2F-023 | P1 | Drive interne mis à jour | Note signée créée et vérifiée dans `00 — Opérations TAKATAK`, signaler la fausse classification `r2fca` = Rapide 2 Nette du vieux registre; ne pas écraser l'archive |
| R2F-004/005 | P0 | **Bloqué LIVE**, issue #11 | Identifier Coolify R2F réel, SHA servi, rollback, politique d'approbation, secrets serveur en coffre et consentement par item AVANT toute soumission externe |
| R2F-016 | P0 | **RÉSOLU historiquement** | Runners de nouveau fonctionnels, CI main 47590249998 réussie; ne pas continuer à le qualifier bloqué |

**Interdictions** : pas d'achat, pas de déploiement staging, aucun message externe ni lead POST sans un oui de Matt pour cet item. Source courante : main `1224338367ed493e5dccc72c7c3eab6ed8b9df91`; CD `47590342649` ignoré. À vérifier avant toute action réelle.


## Recette du 5 décembre 2026 au soir — Codex pour Taktak

R2F-004 et R2F-005 restent ouverts. Identifier l’application reliée à `r2f.ca` dans une session Coolify authentifiée, vérifier son dépôt, son domaine, son mécanisme de publication et la version précédente disponible. Après publication, rapprocher le champ `revision` de `GET /health` du commit de `main`, vérifier `GET /health/integration`, puis obtenir une référence réelle avec un contact synthétique et la retrouver côté TAKATAK. Le contrat de réception figure dans la branche principale de TAKATAK V1 malgré la clôture sans fusion de sa PR #163. Les droits sur le bon client TAKATAK et les paramètres serveurs sont à vérifier.

## Reprise du 2026-12-05 — Taktak R2F (Codex) @ Work

- **PR #9 / correction CI** : code `3933ea05034b85b6f1ced62e1171a9188070a2dd`, CI `47488324793` verte; typecheck, 42/42 tests et build réussis. Le menu existe; seule sa requête de test sur l'état masqué était incorrecte. Promesse 24 h résiduelle retirée de l'accueil. Attendre la CI du HEAD documentaire, puis fusion coordonnée.
- **R2F-004 / R2F-005** : accueil et `/health` 200 au 05/12 06:20:25 UTC; `/health/integration` 503 `unconfigured`. Identifier la ressource de publication R2F et configurer les paramètres serveur autorisés avant recette synthétique avec référence retrouvable côté TAKATAK. Aucun lead envoyé dans cette reprise.
- **R2F-016 historique** : les runners exécutent désormais les étapes. PR #7 est fusionnée dans la base `cac918999a27da4ca2c048314aff25d7c9d57b3a`; les mentions « PR #7 ouverte / runner bloqué » ci-dessous sont archivées. Relire les dépendances V1 actuelles avant de reprendre les autres lignes.

## File historique à réconcilier avec les preuves courantes

Ordre : P0 (bloquant) → P1 → P2. Ne pas marquer `done` sans preuve GitHub/CI et, pour la production, preuve serveur.

| ID | Prio | État | Tâche et critère d'acceptation |
| --- | --- | --- | --- |
| R2F-020 | P1 | Notes GitHub créées; OneDrive bloqué | Connecter l'espace OneDrive correct, lire les notes existantes et établir correspondance/version avant toute écriture ou partage; aucune synchronisation revendiquée |
| R2F-021 | P1 | Dossier de préparation ajouté, preuves requises | Préparer le contrôle dossier client et pièces investisseur, vérifier droits de données tenant, actifs, accès, contrats, états financiers et conformité sans hypothèses présentées comme faits |
| R2F-018 | P1 | Code poussé sur PR #7 — CI non exécutée | Minimiser attribution marketing et référent (allowlist UTM/click IDs, filtrage anciennes sessions, aucun paramètre secret), tester, valider typecheck/Vitest/build |
| R2F-019 | P1 | Code poussé sur PR #7 — CI non exécutée | Clarifier confirmation locale vs statut master authentifié et jumelage professionnel; tests UX et intégration master attendus |
| R2F-001 | P0 | Terminé — PR #4 fusionnée | Validation complète des contacts/codes postaux, attribution conservée après navigation, confirmation impossible par URL seule; tests + CI vert |
| R2F-002 | P0 | Terminé — PR #4 fusionnée | Maintenir les 5 documents d'état, décisions, relève, tâches et déploiement, et les indexer dans AGENTS/README |
| R2F-003 | P0 | Bloqué sur TAKATAK | Préparer la réconciliation de `takatak-v1#163` et transmettre au coordonnateur TAKATAK V1 seul autorisé à fusionner selon `takatak-v1/WORKLOG.md` (release control 2026-10-10); aucun contournement |
| R2F-004 | P0 | Bloqué sur infrastructure | Provisionner app R2F distincte (Coolify si choisi), vérifier DNS/TLS de `r2f.ca`, déployer l'image construite et vérifier `/health`, version de commit et rollback |
| R2F-005 | P0 | Bloqué sur identifiants | Activer côté R2F + TAKATAK les 3 secrets signés serveur; requête synthétique acceptée et référence retrouvable côté TAKATAK; échec amont visible |
| R2F-006 | P1 | Non commencé | Exposer le statut de suivi d'une demande via API autorisée TAKATAK avec autorisations utilisateur/tenant serveur; ne pas stocker de CRM autonome |
| R2F-007 | P1 | Non commencé | Intégrer la connexion TAKATAK Auth/OAuth/OTP et les droits d'accès pour pros; garder la page en état « préparation » avant validation |
| R2F-008 | P1 | Non commencé | Attachements : stockage sécurisé approuvé, vérification fichier/taille/type, scan si requis, données référencées côté TAKATAK; ne pas exposer de fichiers publics |
| R2F-009 | P1 | Non commencé | Informations de confidentialité/conditions contrôlées, droits et gestion des consentements; validation légale avant publication |
| R2F-010 | P1 | Non commencé | Matching QMAPS et publication FLEXS uniquement à travers les APIs TAKATAK et politiques multi-tenant vérifiées |
| R2F-011 | P2 | Accessibilité menu codée en PR #7, CI bloquée | UX FR/EN réelle, vérifications responsive/accessibilité, performance, SEO/sitemap et essais E2E sur navigateur en staging |
| R2F-017 | P1 | Code prêt sur PR #7, CI bloquée | Corriger services/plomberie/Montréal/fuite eau/contact/pros, préserver ville/catégorie, enlever fausses promesses 24 h/jumelage, tests statiques, puis valider typecheck/test/build |
| R2F-012 | P2 | En cours — PR #7 | Durcissement signature/HTTP, blocage redirections et journalisation minimisant les données personnelles; revue complète des dépendances et déploiement encore nécessaires |
| R2F-016 | P0 | Bloqué — [issue #8](https://github.com/takatakca/r2fca/issues/8) | Rétablir l'allocation des runners GitHub Actions pour PR #7 : run 38953920976 (2026-10-16) = zéro étape et runner_id=0; contrôler restrictions/billing, relancer après correction, puis vérifier typecheck/test/build |
| R2F-015 | P0 | En cours, CI bloquée avant exécution | PR #7: rejeter destinations dangereuses/redirects, figer le payload en réessai idempotent, réduire PII en logs, aligner validation du téléphone, tests d'interface en 8 étapes; vérifier typecheck/tests/build avant fusion |
| R2F-014 | P2 | Terminé — PR #6 fusionnée | Sitemap XML des routes publiques, annonce dans robots.txt, noindex de la page connexion inactive, tests CI verts |
| R2F-013 | P2 | Terminé — PR #5 fusionnée | Corriger les liens de catégories, exemples et villes vers un formulaire prérempli; conserver l'intention et l'attribution sans créer de faux services locaux. Tests et CI de PR verts |


- **Note R2F-015 :** contrôle `GET /health/integration` implémenté sur PR #7; une vérification de bout en bout avec une référence master reste bloquée sur TAKATAK V1 et sur l'hébergement R2F.

**Agent : ChatGPT (GPT-6) — 2026-10-24.** Note documentaire; aucune attestation juridique ou déploiement OneDrive revendiqué.

## Reprise
1. Lire `AGENTS.md`, `WORKLOG.md`, `docs/AGENT_HANDOFF.md`.
2. Comparer la branche `main` à la dernière référence documentée et l'état des PR/CI.
3. Poursuivre la première tâche marquée en cours, sinon choisir la première P0 non bloquée.
4. Modifier, vérifier, commit, pousser; mettre à jour cette file et `AGENT_HANDOFF.md`.
5. Pour les opérations bloquées, documenter les prérequis réels et continuer les tâches indépendantes.
