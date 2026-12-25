## 25 décembre 2026 · Codex · PR #19

Le transport refuse une opération inconnue avant tout envoi. Une réponse d’accès avec un total fourni doit contenir exactement ce nombre de fiches. Dix tests locaux réussis avec des données inventées. Base de vérification `583f0e14`. CI de cette base réussie, run 51847571830. Aucun déploiement.

## R2F #17 · 20 décembre 2026 · 17 h 14 HNE · signé Codex

Avant correctif, tête ba51a646ee9ee5c8d42272180dc289afda116cfe, CI 50677550550 sans exécuteur. Main 9ef0679fd29df7a9fcc1d201d8561c5158a1b742.

## État vérifié le 20 décembre 2026

Main est à 9ef0679fd29df7a9fcc1d201d8561c5158a1b742 après #15. Le job CI du commit n’a pas démarré à cause du budget Actions. La livraison Coolify associée a été ignorée. Sept GET publics ont renvoyé HTTP 503 en text/plain à 15 h 40 UTC. La révision servie et l’état de l’intégration restent inconnus. Voir le [relevé du 20 décembre](./R2F_LIVE_SUCCESSOR_2026-12-14.md#20-décembre-2026--preuves-actuelles) pour les routes et les références exactes.

## Successor audit — 2026-12-14 (NO-GO / NOT LIVE)

Current main: `3c2b110059ca9096ebb0a26ba22c945ce0d2e377`; exact CI #47669105617 SUCCESS (12/12 files, 55/55 tests); Coolify deploy #47669214650 SKIPPED. PR #16 and TAKATAK V1 PR #544 remain draft/unmerged. Fresh public health/integration/manifest and comparator-route proof unavailable; do not claim 100% LIVE. See [successor checkpoint](./R2F_LIVE_SUCCESSOR_2026-12-14.md) for evidence and exact owner gates.

# R2F.CA — État réel du projet

## État consolidé après fusion — 2026-12-06 (signature ChatGPT GPT-6)
- [PR #12](https://github.com/takatakca/r2fca/pull/12) fusionnée en `ee3b1664e8f5ffe78c110b70ef62a04e84a923e5` : vérification LIVE GET-only et notes.
- [PR #13](https://github.com/takatakca/r2fca/pull/13) fusionnée en **`b0f730ada17228db613807b2b216eb1467c1f75a`** : comparateur de **trois soumissions apportées par l'utilisateur**, prix CAD/différences, points d'analyse et impression locale; liens depuis `/` et `/conseils`. CI exacte de la PR [47668625078](https://github.com/takatakca/r2fca/actions/runs/47668625078) réussie après correction du codegen TanStack. CI main post-merge [47668766037](https://github.com/takatakca/r2fca/actions/runs/47668766037) : **success** (build, TypeScript, tests); workflow Coolify [47668866315](https://github.com/takatakca/r2fca/actions/runs/47668866315) : **skipped**.
- **Ne pas confondre fusion et LIVE.** Les derniers déploiements GitHub Coolify sont `skipped`; l'URL publique `/comparer-soumissions`, la révision SHA servie et la config R2F→TAKATAK ne sont **pas** prouvées LIVE. Ancien état `/health/integration` 503 unconfigured et aucune référence de lead. Sondes directes du conteneur limitées par DNS local; pas de conclusion de panne globale.
- **Un concurrent étudié** : SoumissionRenovation.ca. Son réseau de trois entrepreneurs et ses contrôles/garanties annoncés ne sont **pas** présents chez R2F; notre outil compare les devis que le client possède et ne fabrique aucun devis ni validation. Preuves : [COMPETITIVE_REVIEW_2026-12-06.md](./COMPETITIVE_REVIEW_2026-12-06.md).
- **Drive** : [note privée signée](https://docs.google.com/document/d/10plOUVn8u_s8w4oBbt2tDrwWicCN-yDn2Qd7ULrE_CM/edit) dans `00 — Opérations TAKATAK`; compte connecté `takatak.ca@gmail.com`, aucun partage externe effectué. L'erreur de classification `r2fca`/Rapide 2 Nette dans l'ancien registre maître est signalée sans écrasement.
- **Blocage de finalisation 100 %** : [issue #11](https://github.com/takatakca/r2fca/issues/11) : propriétaire habilité doit identifier et authentifier la ressource Coolify R2F, confirmer rollback/secret/config API, publier LIVE et montrer SHA servie; tout envoi de demande même synthétique attend l'accord explicite de Matt par item et une preuve de référence retrouvée dans le bon tenant.
- **Aucun achat, aucun projet pilote/staging, aucun paiement, message externe ou POST.** CI de sécurité interne ne vaut ni déploiement ni pilote. **Signature : ChatGPT (GPT-6) — 2026-12-06.**


## Finalisation LIVE et comparaison concurrentielle — 6 décembre 2026 (agent ChatGPT GPT-6)
- **Source actuelle** : `main` `ee3b1664e8f5ffe78c110b70ef62a04e84a923e5` après fusion de [PR #12](https://github.com/takatakca/r2fca/pull/12), préalablement validée sur son exact HEAD `8d82319a102968b006013839f14609eb643c489b` (CI [47614217339](https://github.com/takatakca/r2fca/actions/runs/47614217339) réussie). Cette fusion de code ne certifie **pas** un déploiement LIVE Coolify.
- **Concurrent unique** : [SoumissionRenovation.ca](https://soumissionrenovation.ca/fr/comment-ca-fonctionne) présente la comparaison de trois devis, des contrôles d'entrepreneurs annoncés et une garantie conditionnelle. Analyse et sources : [COMPETITIVE_REVIEW_2026-12-06.md](./COMPETITIVE_REVIEW_2026-12-06.md).
- **Nouvelle fonctionnalité codée sur branche `feat/r2f-quote-comparison-live-20261206`** : [comparateur](../src/routes/comparer-soumissions.tsx) trois devis *fournis par le propriétaire*, calcul déterministe des montants et de l'écart, vérifications facultatives par l'utilisateur, impression, sans appel API, compte, stockage ni envoi automatique. Accessible depuis l'accueil et `/conseils`. Aucun devis, licence, assurance ou garantie ne sont *validés par R2F*.
- **Statut de la nouvelle fonctionnalité** : code poussé mais **pas encore livré/certifié sur le site LIVE**. La page ne doit pas être annoncée comme en ligne tant que le domaine public n'affiche pas sa route et le SHA attendu.
- **Production bloquée** : [issue #11](https://github.com/takatakca/r2fca/issues/11), déploiement Coolify GitHub précédent `skipped`; `/health/integration` 503 `unconfigured` dans la dernière recette historique du 5 décembre, aucun lead accepté. Le 6 décembre, `curl` GET sur `r2f.ca/health` et `/health/integration` depuis le conteneur a échoué DNS; la vitrine publique a été observée via un lecteur web, **pas** la connexion technique. Cette limitation ne prouve pas une panne du domaine.
- **Notes Drive conservées** : [relevé R2F signé du 6 décembre](https://docs.google.com/document/d/10plOUVn8u_s8w4oBbt2tDrwWicCN-yDn2Qd7ULrE_CM/edit) dans le dossier privé existant `00 — Opérations TAKATAK` du compte `takatak.ca@gmail.com`. Ne pas écraser l'archive principale; l'alias historique R2F/R2NETTE y est erroné et signalé.
- **Ordre Matt toujours applicable** : aucun achat, aucun contact/envoi externe ou POST de demande sans **oui explicite pour chaque item**, déploiement **LIVE uniquement**, ni pilote ni staging. Les contrôles CI nécessaires ne sont pas un déploiement pilote. Toute correction production requiert cible, version servie et rollback confirmés.
- **Signature de contribution : ChatGPT (GPT-6), 2026-12-06.**


## Reprise 2026-12-06 — LIVE seul, rapprochement Drive, vérification sans émission
- Agent **ChatGPT (GPT-6)**. Compte Google Drive réellement connecté : `takatak.ca@gmail.com`; note interne dans le dossier privé existant **00 — Opérations TAKATAK** : [Relevé R2F LIVE du 6 décembre](https://docs.google.com/document/d/10plOUVn8u_s8w4oBbt2tDrwWicCN-yDn2Qd7ULrE_CM/edit), contenu relu et non partagé. **Google Drive ≠ OneDrive**; aucun accès OneDrive revendiqué.
- Le vieux fichier Drive maître classe `takatakca/r2fca` comme « Rapide 2 Nette ». **Correction de classification à vérifier** : `r2fca` correspond à **R2F RAPIDE2FIX**, produit de services immobiliers, et `r2neet` à Rapide 2 Nette; ne jamais fusionner leurs tenants/dossiers automatiquement. Archive maître non écrasée.
- `main` vérifié à `1224338367ed493e5dccc72c7c3eab6ed8b9df91`. PR #7, #9, #10 fusionnées; CI main [47590249998](https://github.com/takatakca/r2fca/actions/runs/47590249998) réussie; déploiement [47590342649](https://github.com/takatakca/r2fca/actions/runs/47590342649) `skipped`. [Issue #11](https://github.com/takatakca/r2fca/issues/11) ouverte. PR TAKATAK V1 #163 fermée sans fusion, mais route master `src/app/api/v1/integrations/r2f/leads/route.ts` présente dans `main`.
- Le site d'accueil `https://r2f.ca/` est lisible dans l'outil de recherche web le 2026-12-06. GET `/health` et `/health/integration` non mesurables dans le conteneur (DNS indisponible) et non accessibles dans le lecteur web. La mesure historique du 5 décembre reste **/health 200, /health/integration 503 unconfigured**, sans SHA public ni lead accepté.
- **Nouvelle tâche code** sur branche `docs/r2f-live-readonly-audit-20261206` : `scripts/verify-r2f-live.mjs`, `scripts/verify-r2f-live.test.mjs`, `package.json`, `vitest.config.ts`. Audit à URL fixe `https://r2f.ca`, deux GET seulement, comparaison SHA attendu; refuse de présenter l'état `configured` comme preuve de réception d'un lead. Tests écrits, à vérifier via CI de PR.
- **Règles Matt** : aucun achat ni ressource payante; aucun envoi externe (notamment POST/soumission synthétique, message à prospect/tiers) sans **oui explicite de Matt pour chaque item**; déploiement **LIVE seulement** (pas de staging). Aucune opération externe, aucun achat, aucun POST, aucune publication LIVE déclenchée ici. Commits et notes restent dans les outils de travail autorisés.
- **Bloquants LIVE :** retrouver la ressource R2F Coolify authentifiée, version servie, ancienne image/rollback, activation/autorisation de release et secrets serveur côté système habilité; après accord par item seulement, recette réelle client/tenant. Ne pas extrapoler depuis la CI.
- **Signature de contribution : ChatGPT (GPT-6) — 2026-12-06.**


## Recette du 5 décembre 2026 au soir — Codex pour Taktak

La PR #9 est fusionnée. Sa version de `main` (`2537dd6a930cd42a0667018ebb467166d9fe5067`) a passé la [CI](https://github.com/takatakca/r2fca/actions/runs/47488735227). Le [workflow de déploiement](https://github.com/takatakca/r2fca/actions/runs/47488835733) a été ignoré. Le 5 décembre au soir, depuis un navigateur public, une demande synthétique a atteint l’étape 8. Après un seul envoi, le site a affiché que la demande n’avait pas été transmise. Aucune référence affichée. La [PR #10](https://github.com/takatakca/r2fca/pull/10) propose le téléphone avant la saisie si la configuration est absente et expose la révision de build lorsqu’elle est disponible.

## Vérification actuelle — 2026-12-05 — Taktak R2F (Codex) @ Work

Ce bloc prévaut sur les états historiques d'octobre ci-dessous. Base relue : `main` `cac918999a27da4ca2c048314aff25d7c9d57b3a`, contenant PR #7; aucune PR ouverte avant cette reprise. L'ancien blocage sans runner est dépassé : CI main `43621473003` a exécuté 42 tests, dont deux en échec.

- [PR #9](https://github.com/takatakca/r2fca/pull/9), code `3933ea05034b85b6f1ced62e1171a9188070a2dd` : le menu accessible existant est conservé. Son test recherche le rôle/nom après ouverture et vérifie Échap depuis un lien avec retour du focus. La dernière promesse 24 h non étayée de l'accueil est remplacée par une invitation à décrire son besoin, avec les mêmes coordonnées.
- Vérification : deux échecs reproduits avant correction; Node 22.23.5, typecheck, 42/42 tests et build Nitro réussis. [CI code 47488324793](https://github.com/takatakca/r2fca/actions/runs/47488324793) verte. Le HEAD documentaire suivant doit avoir sa propre CI verte avant fusion.
- Production lue le 05/12 à 06:20:25 UTC : accueil HTTPS 200 avec l'ancienne mention 24 h; `/health` 200; `/health/integration` 503 `unconfigured`. Aucun SHA servi ni réception d'une demande attestés; aucun déploiement ou envoi de lead effectué pendant cette correction.
- Suite : fusion coordonnée après CI exacte du HEAD; vérifier la cible et la configuration serveur R2F, publier puis prouver version servie et référence acceptée côté TAKATAK. Les dépendances V1 historiques doivent être relues dans leur état actuel, pas déclarées encore ouvertes sur la base des notes d'octobre.

## Archives de suivi

Dernière révision : 2026-10-24 | Source de vérité : `takatakca/r2fca` (`main`)

## Vérification du 16 octobre 2026 — confidentialité et preuve CI
- Dépôt `takatakca/r2fca`, `main` SHA `5620704c9406a2bbecf66f9d67dd24dd52e3b3c6` (CI verte connue `38624978335`); PR [#7](https://github.com/takatakca/r2fca/pull/7) ouverte.
- Dernier **code poussé avant cette synchronisation documentaire** : `9b5220f47254be53495c8b563f01a97681c04a02` sur `feat/r2f-secure-intake-and-ux`; relire la branche distante pour le SHA documentaire final.
- `src/lib/takatak/r2f-input.ts`: `sanitizeAttributionSearch` n'autorise que `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `fbclid` et `ttclid` avec plafonds, sans conserver les autres paramètres personnels ou jetons. `sanitizeReferrerOrigin` réduit le référent à l'origine HTTPS/HTTP.
- `src/components/LeadForm.tsx`: les données d'attribution transmises au master TAKATAK suivent le même assainissement, y compris le référent direct sans session.
- `src/lib/takatak/r2f-input.test.ts`: tests de filtrage des paramètres, protection des tokens/courriels, anciennes sessions, limites et référent.
- `src/routes/confirmation.tsx` et `src/test/public-claims.test.ts`: affichage honnête d'une référence locale sans la présenter comme suivi authentifié ni preuve de jumelage. Tests ajoutés mais non exécutés.
- CI observée sur le code [#38953920976](https://github.com/takatakca/r2fca/actions/runs/38953920976): `failure`, `runner_id=0`, `steps=[]`; code pas encore validé par `npm run typecheck`, Vitest ni `npm run build`. Issue [#8](https://github.com/takatakca/r2fca/issues/8) toujours active.
- Tentative de clone GitHub et interrogation DNS/HTTPS `r2f.ca` dans le conteneur de diagnostic : résolution DNS impossible (`Could not resolve host`). Cela **ne démontre pas** une panne Internet généralisée du domaine; aucune preuve de déploiement R2F.
- Backend maître `takatak-v1#163` ouvert / non fusionnable; fusion et déploiement réservés au coordonnateur de release TAKATAK V1.
- **Aucune fusion, aucun déploiement R2F validé**. Cible Coolify R2F, DNS/TLS, secrets runtime et référence lead de bout en bout restent non vérifiés.

## Registre et passation — 24 octobre 2026
- Nouveaux documents de travail sur PR #7 : [registre des agents](./AGENT_NOTES/README.md), [note signée du 24 octobre](./AGENT_NOTES/2026-10-24_CHATGPT_GPT6.md), [financement et transmission du client](./INVESTMENT_AND_CLIENT_HANDOVER.md), [reprise OneDrive en attente](./ONEDRIVE_SYNC_PENDING.md).
- Compte OneDrive demandé : `takatak.ca@gmail.com`, **non connecté et non audité**. Connexion Microsoft SharePoint proposée; ne pas affirmer de synchronisation ni de transfert.
- Vérification GitHub 2026-10-24 : `main` SHA `5620704c9406a2bbecf66f9d67dd24dd52e3b3c6`; PR #7 ouverte avec dernier SHA code/documentation du 16 octobre `9c6820e238434a77f0dbd2dc67a8e3dae64ad6ae`. CI #38954161556: 0 étape, pas de runner. TAKATAK #163 reste ouverte / non fusionnable.
- Aucune preuve de production R2F, de transfert de propriété du dossier client, de validation juridique ou financière. Ces sujets sont expressément listés pour les vérifications préalables.

**Agent : ChatGPT (GPT-6) — 2026-10-24.** Note documentaire; aucune attestation juridique ou déploiement OneDrive revendiqué.

## Mission et frontières
R2F RAPIDE2FIX est le site indépendant d'acquisition de demandes de services résidentiels/commerciaux. TAKATAK V1 contrôle la création des leads, l'identité et l'orchestration. QMAPS et FLEXS demeurent des produits distincts accessibles uniquement via les contrats autorisés de TAKATAK; aucune base de données client partagée directement.

## Constat vérifié
| Domaine | État | Preuve ou limite |
| --- | --- | --- |
| GitHub source de vérité | Terminé | Fusion R2F PR #1, #2, #3, #4, #5 et #6 le 14 octobre 2026 |
| Déconnexion Lovable | Terminé côté code | Vite standard, Nitro, Node 22; aucun service Lovable requis au démarrage |
| Pages R2F | Présentes et navigation corrigée | Accueil, services, demande, contact, professionnels, conseils, connexion (non activée). PR #5 redirige services/problèmes/villes vers une demande contextuelle plutôt que vers une page sans rapport |
| Soumission de demande | Implémentée côté R2F, non vérifiée en production | Fonction serveur signée HMAC; validation Zod; référence retournée seulement après réponse acceptée. PR #4 a durci les champs, l'attribution et la confirmation |
| Authentification professionnelle | Non implémentée | Aucun faux formulaire d'inscription; connexion TAKATAK Auth/entitlements à construire |
| Pièces jointes | Non implémentées | Aucune solution de stockage approuvée; interface indique honnêtement son absence |
| TAKATAK V1 intake | Bloqué en amont | PR https://github.com/takatakca/takatak-v1/pull/163 ouverte au 14 octobre 2026 |
| QMAPS / FLEXS | Dépendances séparées | Voir dépôts respectifs; aucun matching/distribution prétendu actif |
| CI GitHub | Dernier main vert; PR #7 bloquée avant runner | `npm run typecheck`, `npm test`, `npm run build`; dernier main initial vérifié : `37de68645b28ef3a329444f8e201367da159dec9`; fusion #4 : `5e50c208cd2bfc18dd2974ee4934395431076cce` (CI verte); fusion #5 : `7ef9499208c8e34b80fb4aa1b5f79458074b1f6b`; code le plus récent fusionné #6 : `9d55f3fdfe2ad24e949a422a39eca2cdde899a79` (CI main à vérifier) |
| Image Node/Coolify | Code préparé | `Dockerfile.coolify`, `GET /health`; hébergement réel non vérifié |
| Déploiement en ligne | Non confirmé | Workflow opt-in actuellement ignoré; cible, DNS/TLS, secrets et service amont à vérifier |

## Travail en cours — PR #7 (non fusionnée)
- Contrat HTTP signant des données clients : rejet des destinations dangereuses et des redirections; retour sans divulgation de secrets.
- Réessais du formulaire : même contenu JSON tant qu'aucune modification volontaire de l'utilisateur ne survient.
- Diagnostics navigateur : plus d'erreurs brutes / piles / URLs susceptibles de contenir des données clients.
- Interface : mentions FR/EN non fonctionnelles et « Ouvert 24 heures » non prouvées retirées; page d'erreur française.
- La CI de PR #7 **n'est pas verte** : le run [38626042988](https://github.com/takatakca/r2fca/actions/runs/38626042988) a échoué deux fois avant la première étape, avec 0 runner attribué et 0 log exploitable (19:43–19:44 UTC). Ce n'est PAS une preuve d'échec de test, ni une preuve de réussite. PR ouverte tant que non vérifiée.


- La PR #7 ajoute aussi `GET /health/integration` pour vérifier la configuration serveur R2F sans afficher les secrets. La réponse `configured` ne confirme pas la disponibilité du backend TAKATAK.

## Dernière vérification GitHub supplémentaire (2026-10-14)
- Main toujours `5620704c9406a2bbecf66f9d67dd24dd52e3b3c6`, CI principale `38624978335` réussie; PR #7 toujours ouverte.
- PR #7 ajoute un test du parcours réel en 8 étapes et un test d'idempotence du payload, ainsi que la suppression des piles d'erreurs serveur et des contrôles renforcés sur les numéros de téléphone; **les nouveaux tests n'ont pas encore été exécutés** faute de runner.
- Exécution [38628224826](https://github.com/takatakca/r2fca/actions/runs/38628224826) : échec avant la première étape, `runner_id=0`, aucun log de compilation. GitHub indique publiquement Actions opérationnel le 14 octobre; cause exacte interne au compte/dépôt ou ciblée non démontrée.
- TAKATAK V1 [PR #163](https://github.com/takatakca/takatak-v1/pull/163) reste ouverte et divergente de la branche main (42 commits de retard au moment de la vérification); ne pas écraser les changements d'autres agents; la fusion TAKATAK V1 est réservée au coordonnateur de release selon `takatak-v1/WORKLOG.md` du 2026-10-10.

## Développements indépendants supplémentaires en PR #7 — non encore validés en CI
- Les pages Contact, Catalogue de services, Plomberie, Plombier Montréal, Fuite d'eau et Professionnels ont été harmonisées: suppression des fausses promesses « 24 h » et d'un jumelage supposé actif, préremplissage du service/ville/problème dans le vrai formulaire.
- Tests de non-régression `src/test/public-claims.test.ts` ajoutés. Ni ces tests, ni la nouvelle version de la PR n'ont pu tourner faute de runner.
- Dernier code sur la PR avant relève : `b906ba1d8ae7b355397ec955936863fc3f2f2b53`, [CI 38629010303](https://github.com/takatakca/r2fca/actions/runs/38629010303) = échec infrastructure avant toutes étapes (`runner_id=0`). `main` inchangé.

## Mise à jour 2026-10-15 — Sécurité SSR et accessibilité du menu
- PR [#7](https://github.com/takatakca/r2fca/pull/7), dernier **SHA code** `5da41369800f54e2061a80a41fad9c409b642a7e`; nouveau HEAD après ce commit documentaire à relire via GitHub.
- Fichiers code modifiés durant cette session : `src/server.ts`, `src/components/Header.tsx`, `src/components/Header.test.tsx`; `WORKLOG.md` et les cinq docs de relève.
- `src/server.ts` ne journalise plus des objets/chaînes SSR bruts ; il convertit les exceptions en diagnostic minimal avec `describeError`.
- Menu mobile : `aria-expanded` / `aria-controls`, `hidden` quand fermé, touche Échap, retour du focus. Tests Vitest ajoutés, **non exécutés**.
- GitHub Actions [38733994639](https://github.com/takatakca/r2fca/actions/runs/38733994639) : `failure`, aucune étape exécutée, `runner_id=0` ; incident [#8](https://github.com/takatakca/r2fca/issues/8). La cause exacte (facturation, restrictions, service) reste inconnue ; pas de fusion en `main`.
- `main` vérifié : `5620704c9406a2bbecf66f9d67dd24dd52e3b3c6`, dernier CI principal vert `38624978335`. `R2F Coolify deploy` reste `skipped` ; aucune version R2F déployée vérifiée.
- Dépendance `takatak-v1#163` ouverte/non fusionnable ; le contrôle de publication du dépôt TAKATAK réserve la fusion à son coordonnateur.
- **Accès nécessaires** : diagnostic GitHub Actions (billing, quota, runners), application de déploiement R2F/DNS/TLS, secret HMAC + intégration TAKATAK côté serveur.
- **Prochaine action exacte** : rétablir un runner, lancer `npm install --legacy-peer-deps && npm run typecheck && npm test && npm run build` pour le SHA de PR #7, corriger les éventuels échecs et fusionner seulement après CI verte. Ensuite préparer le vrai déploiement R2F et vérifier `/health`, `/health/integration` et une référence master acceptée par TAKATAK.

## Interdictions pratiques
- Ne jamais annoncer que `r2f.ca` sert le nouveau code sans réponse `/health`, SSL, CI et identification de release.
- Ne pas envoyer de leads de production tant que les deux côtés HMAC ne sont pas configurés, testés et autorisés.
- Ne jamais exposer `TAKATAK_R2F_INTAKE_SECRET` via `VITE_`, les logs, captures ou le navigateur.
- Ne pas inventer de frais, d'ententes juridiques, de couverture en temps réel ou de statistiques.
- Maintenir le cloisonnement R2F/TAKATAK/QMAPS/FLEXS.

## Liens
- GitHub R2F : https://github.com/takatakca/r2fca
- PR principale client #2 : https://github.com/takatakca/r2fca/pull/2
- PR base de déploiement #3 : https://github.com/takatakca/r2fca/pull/3
- PR durcissement/relève #4 : https://github.com/takatakca/r2fca/pull/4
- PR navigation contextuelle #5 : https://github.com/takatakca/r2fca/pull/5
- PR référencement #6 : https://github.com/takatakca/r2fca/pull/6
- TAKATAK intake #163 : https://github.com/takatakca/takatak-v1/pull/163
- Tâches : [TASK_QUEUE.md](./TASK_QUEUE.md)
- Relève : [AGENT_HANDOFF.md](./AGENT_HANDOFF.md)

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
