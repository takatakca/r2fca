# R2F.CA — Dossier d'investissement et de transmission client

**Préparation documentaire du 2026-10-24. Non certifié; aucune donnée financière, juridique ou opérationnelle non vérifiée n'est présentée comme acquise.**

## 1. Objet et séparation des responsabilités
R2F RAPIDE2FIX exploite son propre produit. GROUPE TAKATAK contrôle l'identité maître et les APIs d'intégration autorisées. Les clients doivent pouvoir accéder à leurs **propres** dossiers, sans accès croisé entre entreprises. Une acquisition ou un investissement ne transfère pas automatiquement les droits, les logiciels, les secrets ou les données d'autres entreprises; consulter les conventions applicables.

## 2. Inventaire vérifiable
| Sujet | Situation | Preuve |
| --- | --- | --- |
| Code source R2F | Présent, dépôt privé | `takatakca/r2fca` |
| Version approuvée | `main` SHA `5620704c9406a2bbecf66f9d67dd24dd52e3b3c6` | CI réussie `38624978335` rapportée |
| Développements supplémentaires | PR #7 ouverte, non fusionnée | https://github.com/takatakca/r2fca/pull/7 |
| Qualité nouveau code | Non prouvée en CI | 38954161556: échec avant runner; issue #8 |
| Intégration maître TAKATAK | Backend PR #163 ouverte/non fusionnable | https://github.com/takatakca/takatak-v1/pull/163 |
| Déploiement R2F | Préparé côté code, **non vérifié** | `docs/DEPLOYMENT.md` |
| Titularité des actifs, marques, domaines, licences | **À confirmer** | Contrats, registre, NEQ |
| Finance, revenus et coûts | **À documenter** | États financiers, factures et extraits attestés |
| Exports clients et permissions | **Non encore opérationnels** | Auth TAKATAK, politiques tenant et tests serveur |
| Stockage OneDrive des notes | **Non connecté** | `docs/ONEDRIVE_SYNC_PENDING.md` |

## 3. Dossiers de vérification préalable nécessaires
1. **Gouvernance juridique** : société, propriétaires, délégations, clauses de transfert, propriété intellectuelle et droits des sous-traitants.
2. **Financement** : états financiers, revenus comptabilisés, contrats commerciaux, passifs, coûts et prévisions hypothétiques identifiées comme telles.
3. **Actifs numériques** : registre des noms de domaine/DNS, hébergeurs, dépôts, comptes fournisseurs, licences, images, marques, sauvegardes et frais récurrents.
4. **Technique** : architecture, contrat R2F→TAKATAK, SHA, tests réellement réussis, inventaire des dépendances, preuves TLS/health, reprise et rollback.
5. **Vie privée et droit d'accès** : consentement, conservation, accès/exports tenant-scoped, confidentialité, demandes légales, destruction et rétention.
6. **Client repreneur** : mandat signé, administrateurs autorisés, transfert d'accès avec 2FA, liste d'actifs remis, preuves d'acceptation et restrictions contractuelles.

## 4. Registre des points bloquants
- GitHub Actions: runner non attribué aux jobs privés de PR #7; tests et build de cette branche non réalisés.
- Backend TAKATAK PR #163 : non fusionné, relève au coordonnateur autorisé.
- Application R2F sur Coolify/Contabo ou autre hébergeur : aucune preuve de service et version publique R2F.
- Authentification et suivi dossiers, export client, fichiers joints, dispatch QMAPS/FLEXS : inachevés.
- Notes OneDrive : aucun accès; lire et réconcilier les fichiers déjà là avant toute création d'arborescence.

## 5. Livrables et preuves à remettre au client ou à l'investisseur habilité
Le registre d'agents `docs/AGENT_NOTES/README.md`, `WORKLOG.md`, les cinq fichiers de relève, PR/CI et SHA, registre des droits/actifs/contrats, inventaire des comptes et sauvegardes, conditions d'accès aux données, preuves d'export et d'exploitation. **Aucune preuve absente ne peut être remplacée par une affirmation marketing.**

— **Signature documentaire : ChatGPT (GPT-6), 2026-10-24.** Contribution technique, non certification de financement, de conformité ou de propriété.