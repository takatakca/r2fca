# R2F.CA — Journal des décisions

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
