# R2F — Analyse d'un seul concurrent direct et fonctions livrées

**Agent : ChatGPT (GPT-6) — 2026-12-06. État : code en branche GitHub; LIVE R2F non certifié.**

## Concurrence vérifiée : SoumissionRenovation.ca (Québec)

Sources publiques consultées le 2026-12-06 :
- https://soumissionrenovation.ca/fr/accueil — annonce la comparaison de trois soumissions et la vérification régulière de licences RBQ.
- https://soumissionrenovation.ca/fr/comment-ca-fonctionne — décrit la mise en relation avec trois entrepreneurs et la comparaison des devis.
- https://soumissionrenovation.ca/fr/service/entrepreneurs-renovation — décrit les entrepreneurs vérifiés et l'offre de garantie annoncée sous conditions.
- https://r2f.ca/ — vitrine publique R2F, où la mise en relation est explicitement « en préparation » et plusieurs guides de prix « à venir ».
- https://www.rbq.gouv.qc.ca/ — site de l'autorité québécoise des licences, **non intégré par API**.

| Attribut vérifié | Concurrent | R2F vérifiable à l'état précédent | Réalisation / blocage |
| --- | --- | --- | --- |
| Plusieurs devis | Annonce jusqu'à trois offres d'entrepreneurs | Formulaire pour une demande, pas trois devis entrants | **Nouveau comparateur de devis apportés par le client** : trois montants, délais, écart, impression; ce n'est pas une mise en relation automatique |
| Licence d'entrepreneur | Vérification RBQ régulièrement annoncée | Pas de vérification professionnelle active certifiée | Liste à cocher **par l'utilisateur** avec lien au site RBQ; ne jamais prétendre que R2F vérifie |
| Garantie des travaux | Offre annoncée jusqu'à 20 000 $ selon conditions | Aucune garantie R2F prouvée | Aucune garantie inventée; pièces contractuelles, assurance et validation juridique restent requises |
| Guides de prix et contenu | Bibliothèque d'articles et conseils visible | Guides de prix R2F « à venir » | Outil de comparaison sans prix fictifs. La rédaction de guides chiffrés fiables reste une tâche distincte |
| Réception des prospects | Parcours de mise en relation annoncé | Endpoint R2F `/health/integration` historiquement 503 `unconfigured`, aucune référence | Non résolu par le comparateur; Coolify, secrets du master et preuve d'une demande acceptée sont le bloqueur P0 |

## Fonction concrète codée dans ce dépôt

- `src/routes/comparer-soumissions.tsx` : page de comparaison de trois offres, accessible depuis l'accueil et `/conseils`.
- `src/lib/quote-comparison.ts` : montants CAD exacts en cents, décimales françaises, exclusion des valeurs invalides, écart et égalités.
- `src/lib/quote-comparison.test.ts` : régression des calculs, absence de prix imaginaires, erreurs de saisie.
- **Aucun POST, API, stockage local ou transmission de données** par cet outil. Toutes les cases sont déclaratives : aucune attestation ou notation objective des entrepreneurs.
- La version réellement servie par le domaine LIVE doit être vérifiée après une livraison autorisée, avec le SHA et la route correspondante. Aucun fournisseur facturable ni plugin souscrit.

## Pour égaler réellement le concurrent — encore non accompli

1. Réception de devis *réels* de partenaires avec identité TAKATAK, consentement et permissions tenant-scoped.
2. Validation RBQ et autres licences applicable par une source autorisée avec contrat/conditions de réutilisation.
3. Conditions de travaux, garantie et assurance négociées, signées et approuvées; ne pas copier les promesses commerciales d'autrui.
4. Dossiers privés du client et possibilité d'exporter les seules informations auxquelles il a légalement accès.
5. Preuve de production R2F : application Coolify authentifiée, domaine, TLS, SHA effectivement servi, configuration master et référence de demande retrouvée côté TAKATAK.

## Règles en vigueur

Aucun achat; aucun message, paiement ni soumission de demande sans un « oui » de Matt pour **chaque** item; publication **LIVE uniquement**, sans staging ou pilote. Les contrôles internes de qualité/CI ne constituent pas un environnement pilote. Le code source **n'est pas** une preuve de publication.

**Signature : ChatGPT (GPT-6), 2026-12-06.**
