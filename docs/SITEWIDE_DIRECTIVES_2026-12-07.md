# Directives sitewide R2F — 2026-12-07

Ordre de Matt du 2026-12-06, applicable à R2F et à intégrer au standard de tous les projets.

## État observé
- Site public consulté en lecture seule : https://r2f.ca/ ; la page d'accueil se rend en français.
- La navigation publique extraite contient « Aide », mais aucun sélecteur FR/EN/ES n'est exposé dans le contenu rendu. Le composant source `src/components/Header.tsx` ne contient pas de sélecteur de langue.
- Le composant Header source ne contient pas de mécanisme de préférence linguistique mémorisée. Le formulaire `src/components/LeadForm.tsx` expose seulement Français et English pour la langue de contact; espagnol absent.
- Recherche du dépôt pour « rabais nouveau client », « discount », « inscription » et variantes : aucun montant de promotion ni offre approuvée trouvé. Ne jamais inventer un rabais.
- Aucun parcours d'inscription client exploitable n'a été identifié dans les composants/routes examinés; `/connexion` est historiquement décrit comme inactif. Un pop-up qui promettrait une inscription ou un rabais serait trompeur sans endpoint, compte et mécanisme d'éligibilité.
- Le contenu public de l'accueil n'expose pas de bulle d'aide « Need help? »; le lien « Aide » existe dans la navigation. Le contrôle de non-chevauchement mobile n'a pas été possible via l'extraction texte seule.
- Recherche du dépôt : aucune route source `confidentialite` ou `privacy` trouvée par recherche de code. Les URL publiques /confidentialite et /privacy n'ont pas pu être ouvertes par l'outil web. Il n'est donc pas prouvé qu'une politique bilingue soit accessible sur toutes les pages.

## Directives d'implémentation
1. Langues : sélecteur FR/EN/ES toujours visible, langue du navigateur comme défaut uniquement lorsqu'aucun choix mémorisé n'existe, choix conservé côté navigateur. Traduire les éléments essentiels (navigation, demande, contact, inscription, messages/erreurs, confidentialité et consentement), pas nécessairement les articles éditoriaux. Ne pas traduire automatiquement les données saisies par les clients.
2. Inscription : pop-up trilingue seulement après qu'un vrai parcours d'inscription soit disponible. Ne jamais le montrer à un compte déjà inscrit ni après un refus/une fermeture si la règle d'affichage convenue l'exclut. L'offre doit provenir d'une décision commerciale documentée et validée; aucun montant ne figure dans les notes consultées. Préparer la mécanique sans afficher de valeur ni prétendre qu'un compte a été créé.
3. Aide : aide discrète en bas à droite, avec espace de sécurité mobile; mesurer le viewport et réserver un dégagement au-dessus des CTA téléphone, demande et achat. Pas de chevauchement, de focus trap ni de bouton masqué.
4. Loi 25 : conserver les exigences de la directive Matt du 2026-12-06 : politique FR/EN, responsable Pierre Lévesque, consentement réel avant tout traceur non essentiel, finalités, droits d'accès/rectification/suppression/retrait, et formulaires conformes. Ne pas charger de pixel/analytics avant consentement. L'adresse de contact du responsable, les finalités détaillées, la conservation, les sous-traitants et les procédures de droits doivent être confirmés avant une publication juridique.

## État / blocages
- CODE / PRODUCTION : aucune nouvelle fonctionnalité trilingue, pop-up, bulle flottante ou politique n'est publiée par cette note.
- Offre de nouveau client : BLOQUÉE — aucun montant/avantage dans les notes R2F consultées.
- Inscription : BLOQUÉE — parcours/endpoint et statut serveur « déjà inscrit » à identifier.
- Loi 25 : NON CERTIFIÉE — les preuves publiques accessibles ne démontrent pas une politique bilingue complète, un gestionnaire de consentement préalable ou l'exercice fonctionnel des droits.
- Vérification mobile : NON EFFECTUÉE — inspection visuelle interactive réelle requise.
- Production : non modifiée. Aucun achat, aucun POST, aucun courriel client, aucun changement Coolify.

## Prochaines actions
1. Définir le parcours de compte/inscription réellement disponible et le signal fiable d'un client inscrit.
2. Faire confirmer par Matt l'avantage commercial exact si aucun montant/avantage n'existe dans les sources approuvées; ne pas afficher d'offre avant cela.
3. Implémenter le sélecteur et le dictionnaire des chaînes essentielles, puis tests de préférence navigateur/mémorisation et FR/EN/ES.
4. Implémenter la fenêtre d'inscription uniquement après le vrai endpoint; assurer suppression permanente pour comptes inscrits.
5. Construire le composant d'aide avec tests responsive et vérification réelle sur mobile.
6. Construire la politique et le gestionnaire de consentement à partir des finalités, sous-traitants, durées et contacts confirmés; valider les parcours d'accès/correction/suppression/retrait.
7. Valider CI et ouvrir PR; aucun déploiement LIVE sans gate de production autorisé et preuve de SHA servi.

Signature : ChatGPT (GPT-6), 2026-12-07. Note technique de suivi, pas un avis juridique ni une certification de conformité.

## Rotation 10:49 — 2026-12-07
Code poussé PR #15 : Header FR/EN/ES avec préférence locale et navigateur (a9964b586cc3); attribution LeadForm refusée par défaut (46c006684791); retrait des liens Google Fonts du root (a999e7778ee2); préférences globales et lien aide non superposé en flux (21d1ea186278). CI non certifiée, aucun LIVE. Reste : traductions parcours, audit capture attribution en amont et réessais, tests consentement/retrait, politique FR/EN et droits serveur, vraie bulle mobile, Auth et popup sans montant inventé. Issue #11 ouverte, cible Coolify/rollback non vérifiés. Aucune fusion ni envoi. Prochaine action : auditer r2f-input et capture attribution, ajouter tests puis vérifier CI exacte. Loi 25 non certifiée.
