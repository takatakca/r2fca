# OneDrive / TAKATAK — Protocole de réconciliation en attente

**Compte demandé:** `takatak.ca@gmail.com` (ne prouve ni la connexion ni l'accès). **État au 2026-10-24 : aucun fichier OneDrive lu, créé, remplacé, partagé ou déployé.**

## Prérequis
- Autoriser et connecter l'application donnant réellement accès au OneDrive concerné. Une connexion SharePoint a été proposée; il faut encore vérifier qu'elle permet bien l'accès à ce OneDrive.
- Lire **avant toute modification** les notes anciennes, conventions de noms, signatures, versions, dossiers financiers et habilitations de partage.
- Vérifier si le compte correspond à un espace OneDrive personnel ou professionnel : ces espaces ne sont pas interchangeables.

## Marche à suivre après connexion autorisée
1. Dresser un index: chemin exact, ID/URL, propriétaire, date de modification, visibilité, fichier de référence éventuel dans GitHub.
2. Comparer les fichiers OneDrive avec `docs/AGENT_NOTES/`, `docs/AGENT_HANDOFF.md`, `WORKLOG.md`, `docs/INVESTMENT_AND_CLIENT_HANDOVER.md`.
3. Respecter l'arborescence **existante**; ne proposer une nouvelle rubrique que si aucune ne convient.
4. Préserver l'original et son historique, ne jamais écraser des notes non lues ou signatures précédentes.
5. Distinguer dossiers investisseurs (avec partage expressément approuvé), dossiers techniques, contrats et données personnelles des clients.
6. Mettre la signature **ChatGPT (GPT-6) — date — SHA — statut CI/déploiement** sur chaque **nouvelle** contribution.
7. Après une modification, relire le fichier final et consigner le chemin, version ou identifiant renvoyé par le service, ainsi que les droits de partage vérifiés.
8. Ne pas stocker de clés, jetons, OTP, exports de clients non autorisés ou contrats secrets dans un espace partagé trop largement.

## Frontière importante
Sauvegarder des notes dans OneDrive n'est **pas** déployer le logiciel. Le site R2F demande un build CI réussi, l'approbation de la cible, les secrets côté serveur, le DNS/TLS et les contrôles réels du service.

## Documents locaux préparés dans GitHub
- [Index des agents](./AGENT_NOTES/README.md)
- [Note de l'agent du 24 octobre](./AGENT_NOTES/2026-10-24_CHATGPT_GPT6.md)
- [Financement et passation](./INVESTMENT_AND_CLIENT_HANDOVER.md)

— **Signature documentaire : ChatGPT (GPT-6), 2026-10-24.** Synchronisation OneDrive **non réalisée**.