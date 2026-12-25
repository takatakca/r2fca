## 25 décembre 2026 · Codex · PR #19

Vérifier la CI sur la nouvelle tête de #19. Avant activation, faire valider la liste des champs d’accès, notamment metadata, et le traitement manuel au-delà de 500 fiches. Base de vérification `583f0e14`. CI de cette base réussie, run 51847571830. Aucun déploiement.

## R2F #17 · 20 décembre 2026 · 17 h 14 HNE · signé Codex

Attendre la CI de la nouvelle tête et le retour des deux routes de santé. Comparer la révision publique au main courant avant revue.

## Priorités vérifiées le 20 décembre 2026

- **R2F-004/005 et #11.** Confirmer la cible Coolify et l’image de retour auprès de l’opérateur. Après rétablissement de l’origine, obtenir le SHA exact et la santé de l’intégration. Une référence de demande dans le bon tenant reste une opération séparée soumise à autorisation.
- **CI.** Le budget Actions a empêché le job de main de démarrer. Reprendre la validation du commit exact quand un runner peut exécuter les étapes.
- **Droits individuels.** #16 est en brouillon et TAKATAK V1 #544 est ouverte hors brouillon. Les deux restent non fusionnées, avec la validation propriétaire et les dépendances SMTP et migration.
- **Preuves.** Le [relevé du 20 décembre](./R2F_LIVE_SUCCESSOR_2026-12-14.md#20-décembre-2026--preuves-actuelles) distingue l’état public, GitHub et les actes opérateur.

## Priorities after successor audit — 2026-12-14

| ID | Priority | Verified state | Exact remaining criterion |
| --- | --- | --- | --- |
| R2F-004/005 | P0 | Owner/infrastructure blocked; Coolify deploy #47669214650 SKIPPED; no fresh health/SHA | Identify existing R2F Coolify app + rollback; verify GET health, integration and exact served SHA; owner-approved server config and separately approved synthetic lead receipt in correct tenant |
| R2F-022/024 | P1 | GET-only verifier and comparator code are in main; current public endpoints/routes not freshly verifiable | Fresh public GET evidence and exact release SHA; do not infer from CI or last-week crawl |
| R2F-006/007/008/010 | P1 | Not certified/activated | Tenant-scoped master API/Auth, approved private file storage and QMAPS/FLEXS API permissions |
| Privacy PR #16 / master PR #544 | P1 | Both OPEN/DRAFT/UNMERGED; R2F exact-head CI #47998191777 green; master migration source-only | Exact-head master CI, owner/legal approval, server-only SMTP/integration configuration, staff/retention/recipient gates; no email or migration before approval |
| R2F-009 / R2F-021 | P1 | Legal and investor evidence not certified | Approved privacy officer, processors/recipients, retention, complaints/incidents and verified legal/financial/operational evidence |

See [2026-12-14 successor checkpoint](./R2F_LIVE_SUCCESSOR_2026-12-14.md). No safe production correction is available without the owner-controlled Coolify context and approvals. Preserve LIVE-only and no-outbound-send rules.

# R2F.CA — File d'exécution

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


## Directives sitewide de Matt — 2026-12-07
| ID | Priorité | État factuel | Critère de réussite |
| --- | --- | --- | --- |
| R2F-026 | P1 | À implémenter | Sélecteur FR/EN/ES toujours visible; langue navigateur par défaut; préférence mémorisée; parcours essentiels traduits |
| R2F-027 | P1 | Bloqué — inscription et offre non documentées | Pop-up trilingue relié à une vraie inscription; jamais affiché aux inscrits; montant/avantage uniquement depuis notes commerciales approuvées (aucun trouvé dans les notes R2F consultées) |
| R2F-028 | P1 | À implémenter | Bulle d'aide discrète en bas à droite; tests viewport mobile prouvant l'absence de chevauchement avec téléphone/demande/achat |
| R2F-029 | P0 | NON CERTIFIÉ — Loi 25 | Politique FR/EN, Pierre Lévesque nommé, consentement préalable des traceurs non essentiels, finalités, droits fonctionnels et formulaires conformes; preuves de production à conserver |

Détails et constats : [SITEWIDE_DIRECTIVES_2026-12-07.md](./SITEWIDE_DIRECTIVES_2026-12-07.md). Aucun changement LIVE, aucun achat, aucun POST ou envoi externe. L'outil web a pu lire la page d'accueil publique en français; les routes de confidentialité demandées n'ont pas été accessibles et la vérification mobile visuelle n'a pas été faite.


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
