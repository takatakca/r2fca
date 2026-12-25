## 25 décembre 2026 · Codex · PR #19

Le contrat TAKATAK de la révision 0b50f7eb fournit resultCount. En cas de divergence avec la liste reçue pour un accès terminé, refuser la réponse. Le plafond de 500 reste inchangé. Base de vérification `583f0e14`. CI de cette base réussie, run 51847571830. Aucun déploiement.

## R2F #17 · 20 décembre 2026 · 17 h 14 HNE · signé Codex

Conserver le statut HTTP après expiration du flux. Ne jamais exposer les messages d’erreur distants. Refuser les SHA de type non textuel avant tout accès réseau.

## 20 décembre 2026 — Portée de la relève #17

Conserver les décisions et le code de #15. La relève #17 rapproche les sources et les observations publiques après sa fusion. La disponibilité de la CI dépend du budget Actions. La décision de mise en production dépend toujours de la cible Coolify attestée et de l’autorisation du propriétaire. Les opérations SMTP, la migration, la validation juridique et les envois restent soumis aux accords prévus. Voir le [relevé du 20 décembre](./R2F_LIVE_SUCCESSOR_2026-12-14.md#20-décembre-2026--preuves-actuelles).

## 2026-12-14 — No new production authorization; preserve release gates

This successor pass found no fresh public health/SHA proof and no usable app-scoped Coolify view. Main CI #47669105617 is green, but Coolify deploy #47669214650 is SKIPPED. PR #16 and master PR #544 remain draft/unmerged. This is not authorization to merge, deploy, change DNS, activate SMTP, alter secrets, apply a migration or submit a synthetic/customer lead. Existing rule remains: LIVE only; no external send/POST without separate explicit owner approval for that exact item. See [successor checkpoint](./R2F_LIVE_SUCCESSOR_2026-12-14.md).

# R2F.CA — Journal des décisions

## 2026-12-06 — Publication code ≠ publication LIVE (signature ChatGPT GPT-6)
La PR [#13](https://github.com/takatakca/r2fca/pull/13) est fusionnée au commit `b0f730ada17228db613807b2b216eb1467c1f75a` avec [CI exacte main #47668766037](https://github.com/takatakca/r2fca/actions/runs/47668766037) réussie. Le déploiement GitHub Coolify [#47668866315](https://github.com/takatakca/r2fca/actions/runs/47668866315) est `skipped`. Le comparateur se trouve donc dans la base Git, **pas prouvé LIVE**. Les offres/contrôles affichés sont ceux entrés ou cochés par le propriétaire, pas des certifications faites par TAKATAK ou R2F. Une véritable parité concurrentielle (trois vrais entrepreneurs, garanties contractuelles) reste impossible à certifier sans réseau, permissions et accords. La révision déployée, le traitement des leads et le dossier privé du client restent des jalons distincts.
Règle Matt : aucune dépense, aucun envoi externe sans autorisation **par item**, **LIVE uniquement**, aucune préproduction ni pilote. Aucune publication de secrets.
— Signature : ChatGPT (GPT-6), 6 décembre 2026.


## 2026-12-06 — Fonction concurrentielle et limites des preuves
- Comparatif vérifié avec **un seul concurrent direct** : SoumissionRenovation.ca; trois devis, contrôle de licences et garantie conditionnelle sont ses offres *annoncées*, pas des services R2F. Sources et portée : [COMPETITIVE_REVIEW_2026-12-06.md](./COMPETITIVE_REVIEW_2026-12-06.md).
- Construire un comparateur indépendant de **devis déjà reçus** par le propriétaire. Prix CAD exacts, écart et liste déclarative de documents; aucun score subjectif, garantie, devis ou licence d'entrepreneur inventés.
- La page n'envoie rien, ne stocke aucune entrée et n'ouvre aucun compte. L'action facultative d'impression reste locale au navigateur. Un lien vers le site officiel de la RBQ n'est pas une vérification RBQ effectuée par R2F.
- Séparation stricte : `R2F RAPIDE2FIX` != `Rapide 2 Nette`/`r2neet`, malgré une mauvaise entrée historique du Drive maître; aucune migration implicite.
- État Release : PR #12 fusionnée à main `ee3b1664e8f5ffe78c110b70ef62a04e84a923e5`, CI de source verte, CD Coolify non confirmé. Les changements de la nouvelle branche ne sont pas publiés LIVE avant preuve.
- Ordre Matt : **aucun achat**, aucun POST/envoi externe sans **oui par item**, environnement de publication **LIVE uniquement**. Aucun test de production destructif ni contrôle d'intégration externe non approuvé.
- **Signature d'agent : ChatGPT (GPT-6), 2026-12-06.**


## 2026-12-06 — Règles imposées à la reprise, signature ChatGPT (GPT-6)
- **LIVE seulement** : aucune publication en staging/préproduction. CI et tests de code restent des vérifications, pas des déploiements.
- **Aucun achat** : aucune ressource payante, licence ou facturation lancée.
- **Aucun envoi externe sans « oui » de Matt par item** : pas de courriel, message, submission de lead (même synthétique), paiement ou mutation de fournisseur tiers dans cette session.
- Lecture et documentation dans le Drive privé connecté `takatak.ca@gmail.com` et le repo GitHub permises dans le périmètre de travail; ne pas partager les fichiers ni divulguer les secrets.
- `r2fca` = R2F RAPIDE2FIX ; `r2neet` = Rapide 2 Nette. L'ancien registre Google Drive contient un mauvais alias, non corrigé directement pour préserver la longue archive ; nouvelle note datée privée dans le dossier existant.
- Une CI verte ne prouve pas le LIVE. Deux GET santé + révision validée ne prouvent toujours **pas** une demande réellement acceptée ; celle-ci requiert approbation Matt par item et preuve tenant.
- Source probante: `main` `1224338367ed493e5dccc72c7c3eab6ed8b9df91`, CI `47590249998` succès, déploiement `47590342649` ignoré, issue #11 toujours ouverte.
- Note Drive interne : https://docs.google.com/document/d/10plOUVn8u_s8w4oBbt2tDrwWicCN-yDn2Qd7ULrE_CM/edit


## Recette du 5 décembre 2026 au soir — Codex pour Taktak

Quand la configuration serveur de réception manque, la route `/demande` présente le téléphone officiel avant toute saisie du formulaire sur cette page. La fonction serveur renvoie un booléen. Lorsque le formulaire est offert, l’acceptation reste décidée par le service TAKATAK à l’envoi. Le contrôle de révision de `/health` accepte uniquement un SHA de build complet et conserve la réponse historique quand le SHA manque. Le contrôle de vie demeure indépendant de la disponibilité de la réception.

## 2026-12-05 — Correction bornée de la CI et de la promesse de disponibilité

PR #9, code `3933ea05034b85b6f1ced62e1171a9188070a2dd`, CI `47488324793` verte : conserver le composant menu mobile déjà accessible. Un élément `hidden` n'a pas de nom accessible exploitable pour la requête initiale du test; vérifier son absence de l'arbre accessible fermé, puis son rôle/nom, `aria-controls`, visibilité, Échap et retour du focus depuis un lien après ouverture. Aucun test n'est supprimé.

La mention résiduelle « Ouvert 24 heures » de l'accueil n'est étayée par aucun horaire dans le dépôt; la page contact précise déjà que les heures de réponse ne sont pas garanties. Remplacer cette promesse par « Parlez-nous de votre besoin » et conserver les coordonnées. Ne fixer aucun nouvel horaire ni prix. Les anciens constats PR #7 ouverte / runner absent sont historiques : main `cac918999a27da4ca2c048314aff25d7c9d57b3a` contient cette PR et ses tests s'exécutent. **Signature : Taktak R2F (Codex) @ Work.**

## 2026-10-24 — Organisation des preuves et contrôle du dossier
Le propriétaire demande de réutiliser les notes d'agent déjà conservées sur le OneDrive du compte `takatak.ca@gmail.com`, de signer les nouveaux textes d'agent et de préparer les dossiers pour financement et reprise du contrôle client. L'accès OneDrive n'est pas encore connecté: nous ne créons pas de nouvelle arborescence cloud avant d'avoir lu et respecté l'existant, et nous ne revendiquons aucun déploiement OneDrive. Un registre de contribution est ouvert sous `docs/AGENT_NOTES/`, un dossier de vérification préalable dans `docs/INVESTMENT_AND_CLIENT_HANDOVER.md` et un protocole de synchronisation bloquée dans `docs/ONEDRIVE_SYNC_PENDING.md`. Ces textes ne donnent aucun droit nouveau à l'investisseur ou au client sur l'identité centrale ou les données d'autres tenants. Les signatures d'agent sont descriptives et non légales. **Agent: ChatGPT (GPT-6) · 2026-10-24.**



## 2026-10-14 — GitHub est maître
L'application R2F maintient son code et son historique dans `takatakca/r2fca`. La migration hors runtime/outil Lovable est fusionnée (PR #1). Ne pas introduire un fournisseur de génération comme dépendance de build.

## 2026-10-14 — Produits cloisonnés
R2F demeure une application publique avec sa propre navigation et son identité; TAKATAK V1 est l'autorité des identités et données maîtres. Pas d'accès direct aux bases QMAPS/FLEXS ni de menus R2F injectés dans le tableau de bord TAKATAK sans entitlement.

## 2026-10-14 — Acceptation des leads
Le navigateur envoie à une fonction serveur R2F; celle-ci signe le corps exact du POST vers `/api/v1/integrations/r2f/leads` avec HMAC-SHA256, identifiant idempotent et horodatage. Aucun secret dans le navigateur. Consentement de contact requis; publicité facultative. Une page de confirmation n'est pas une preuve d'intégration tant qu'une référence n'a pas été acceptée par le vrai service master.

## 2026-10-14 — Déploiement indépendant et explicitement configuré
Node.js 22 + Nitro. `Dockerfile.coolify` est préparé, mais ne prouve pas que Coolify est le fournisseur réellement choisi. Le workflow `R2F Coolify deploy` est opt-in après la CI de `main`; ne jamais activer sans cible vérifiée, secrets, DNS/TLS et contrôle de version.

## 2026-10-14 — Pas de faux succès
Pas de formulaires « envoyés » qui appellent simplement `preventDefault`. Pas de simulation d'auth, d'upload ou de dispatch FLEXS/QMAPS. Si l'amont ne répond pas, l'utilisateur voit une erreur et peut réessayer; les champs ne sont pas effacés.

## 2026-10-14 — Données de formulaire
Valider côté navigateur pour l'ergonomie, côté serveur pour l'autorité. Codes postaux canadiens complets normalisés, téléphone/courriel utilisables. Conserver la provenance de campagne en session uniquement lorsque le visiteur commence une demande; ne pas utiliser ce stockage comme preuve d'authentification.

## Infrastructure transversale déjà décidée
L'écosystème TAKATAK privilégie Contabo/Coolify pour ses applications web et conserve MochaHost pour les services hérités / email et DNS selon les domaines. Ce choix global **n'établit ni une app Coolify R2F opérationnelle ni un cutover R2F autorisé** : ne pas réutiliser automatiquement les secrets ou ressources des autres produits.

## 2026-10-14 — Navigation vers des demandes contextualisées
Les catégories, exemples de problèmes et villes de la page d'accueil ainsi que les liens de régions du pied de page ne pointent plus vers une page plomberie à Montréal non pertinente. Ils transfèrent le service, la ville ou la description vers le formulaire via `sessionStorage` une seule fois, en respectant les limites de champs. Les données ne sont pas prises pour une confirmation ou un système de suivi.

## 2026-10-14 — Référencement fidèle aux routes existantes
`public/sitemap.xml` liste seulement les pages publiques actuellement implémentées, et `robots.txt` pointe vers ce sitemap. Les routes de confirmation et la connexion professionnelle inactive sont exclues du sitemap et marquées noindex. L'existence d'un sitemap ne prouve pas un DNS ni un déploiement réel.

## 2026-10-14 — Sécurité des données entrantes et confidentialité des journaux
Pour les données privées de demandes signées, `fetch` ne suit aucune redirection vers un domaine non prévu. Les origines de service sont HTTPS (localhost HTTP en développement seulement) sans identifiants, chemin, fragment ou query; l'identifiant d'intégration est restreint à des caractères sûrs. En cas d'erreur réseau, le message brut du transport n'est pas journalisé. Le client n'enregistre ni détails d'exception, ni pile, ni URL complète ou champs client. Les réessais réutilisent le payload initial (consentement horodaté inclus) jusqu'à modification du formulaire, conformément au contrat d'idempotence TAKATAK. PR #7 non fusionnée faute de CI exécutable : aucune prétention de mise en service.


## 2026-10-14 — Vivacité et configuration sont des signaux différents
`/health` vérifie seulement le fonctionnement du processus web. Le nouvel endpoint public `/health/integration` ne divulgue ni origines API ni identifiants ni secrets; il signale exclusivement si les variables server-side sont plausibles. Un `200 configured` n'affirme **pas** l'acceptation réelle des leads; seule une soumission synthétique de bout en bout le prouve.

## 2026-10-14 — Isolation des tests et diagnostic PII réduit
Les tests de soumission réinitialisent les globales Vitest après chaque cas (`vi.unstubAllGlobals()`), ce qui évite un faux résultat dû à un faux `fetch` précédent. Nouveau test UI du formulaire en 8 étapes vérifiant l'identité exacte de deux réessais. `describeError()` réduit désormais les diagnostics serveur au nom de la classe et à un statut HTTP sûr; ne jamais journaliser les messages/stack/cause pouvant contenir du contact utilisateur. Le numéro de téléphone rejette les lettres et caractères interdits avant arrivée au master.

## 2026-10-14 — Respect du contrôle de release TAKATAK V1
Le WORKLOG du dépôt `takatakca/takatak-v1` contient une règle de release control (2026-10-10) : le coordonnateur TAKATAK V1 désigné est seul habilité à fusionner sur `main` ou déclencher staging/production. Ne pas réconcilier par écrasement ni fusionner `takatak-v1#163` depuis une session R2F; préparer uniquement l'analyse et remettre la PR au coordonnateur.

## 2026-10-14 — Ne pas annoncer des opérations non activées
La navigation des catégories, des problèmes et des villes du catalogue doit préremplir `/demande` sans prétendre que les professionnels y sont déjà disponibles. Les mentions 24 heures/7 jours sont retirées tant qu'aucun horaire réel n'est approuvé. La page professionnelle précise que l'inscription, le jumelage TAKATAK/FLEXS et la distribution des occasions sont encore en préparation. Tests de régression ajoutés en PR #7, en attente de CI (issue #8).

## 2026-10-15 — Diagnostics SSR minimisés et navigation accessible
La gestion des erreurs SSR doit enregistrer exclusivement un type d'erreur sûr et un statut HTTP, sans corps de réponse ni chaînes arbitraires susceptibles de divulguer une demande client. Le menu mobile R2F doit exposer son état d'ouverture aux lecteurs d'écran, se fermer à Échap et replacer le focus sur son déclencheur. Modifications et tests ajoutés dans la PR #7; CI impossible faute de runner (issue #8), donc absence de validation de compilation et de tests.

## 2026-10-16 — Minimiser l'attribution publicitaire et éviter un faux statut de dossier
Le parcours conserve seulement les noms explicitement utiles de campagne (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `fbclid`, `ttclid`) et l'origine HTTP(S) du référent, jamais les paramètres `email`, `code`, `access_token` ou des chemins sensibles. Les valeurs déjà stockées localement sont nettoyées au prochain accès, les champs marketing plafonnés. Une référence en `sessionStorage` représente uniquement un reçu local après acceptation; la page de confirmation ne doit pas affirmer un suivi authentifié ni un jumelage actif. Code et tests en PR #7, pas encore validés CI (issue #8).

## Décisions restant à approuver
- Espace/application/réseau cible **spécifiques à R2F** : **non confirmés** (infrastructure partagée Contabo/Coolify envisagée).
- URL publique `www` ou sans `www`, DNS et certificats : **non confirmés**.
- Fournisseur et stratégie de conservation des pièces jointes : **à décider**.
- Ententes juridiques, politiques publiées et gestion des cookies : **à valider**.

Toute nouvelle décision significative doit être datée, motivée et reliée à un commit/PR dans ce fichier.


## 2026-12-07 — Directives sitewide langues, inscription, aide et Loi 25
Appliquer FR/EN/ES avec détection navigateur seulement au premier accès et préférence mémorisée; traduire les parcours essentiels. Le pop-up d'inscription exige un endpoint et un statut fiable de compte déjà inscrit; il reste bloqué tant que le parcours n'existe pas. Aucun montant/avantage de nouveau client n'a été trouvé dans les notes R2F consultées : ne rien inventer. L'aide flottante doit rester discrète en bas à droite et ne jamais masquer les CTA, particulièrement sur mobile. La Loi 25 exige une politique FR/EN, Pierre Lévesque nommé, consentement préalable aux traceurs non essentiels, finalités et exercice effectif des droits. Ne pas déclarer conforme avant preuves réelles. Aucun déploiement, achat, POST ou message externe. Détails : `docs/SITEWIDE_DIRECTIVES_2026-12-07.md`.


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
