# Brief Éditorial & Stratégique — VerifMoteur (`verifmoteur.com`)

## Identité projet
- **Nom du site** : VerifMoteur
- **Domaine canonique** : `https://verifmoteur.com` (`NEXT_PUBLIC_SITE_URL=http://localhost:3000` en build local avant déploiement)
- **Niche** : Diagnostic auto DIY & entretien véhicule (valises OBD2, boîtiers Bluetooth, boosters, chargeurs de batterie, compresseurs portables & testeurs)
- **Tag Partenaire Amazon dédié** : `verifmoteur-21`
- **ID Google Search Console** : `UNKNOWN` (à renseigner lors du déploiement Cloudflare Pages)
- **Auteur (E-E-A-T)** : Julien Moreau (nom de plume sobre, initiales « JM », zéro photo IA, zéro fausse qualification de mécanicien certifié ou d'atelier fictif)
- **Palette visuelle (Option A — Atelier Graphite & Ambre)** : Fond `#FAFAFA`, Primaire `#18181B`, Accent `#D97706` (hover `#B45309`), Texte `#18181B` / `#52525B`
- **Étanchéité absolue** : 0 lien ni mention vers aucun autre site externe du réseau.

## Cible & besoins résolus
- **Automobilistes face à un voyant moteur ou avant le contrôle technique** qui veulent lire et comprendre un code défaut sans payer un passage valise à chaque alerte.
- **Propriétaires de véhicules français récents (Peugeot, Citroën, DS, Renault, Dacia)** exposés aux limitations des passerelles de sécurité (SGW) ou aux pannes FAP / antipollution.
- **Conducteurs prévoyants (hiver, diesel, véhicules peu roulants)** cherchant un booster de batterie fiable, un chargeur mainteneur compatible AGM/Start-Stop ou un compresseur portable précis.

## Critères techniques objectifs retenus
- **Compatibilité & protocoles** : norme OBD2 / EOBD (essence ≥ 2001, diesel ≥ 2004), gestion de la passerelle SGW (Stellantis / Renault / FCA), couverture calculateurs (moteur seul vs ABS, Airbag, boîte, BMS).
- **Fonctions de service vérifiables** : lecture/effacement défauts, données temps réel, reset vidange, frein de parking électrique (EPB), régénération FAP, enregistrement batterie (si non documenté sur la fiche : `UNKNOWN`).
- **Modèle économique réel** : sans abonnement vs abonnement annuel / licence par marque, coût estimé sur 3 ans, langue française native.
- **Batteries & pneus** : courant de crête (`A`), cylindrée max essence/diesel (`L`), compatibilité batteries plomb/AGM/EFB/Gel/Lithium, intensité de charge (`A`), pression max (`bar` / `PSI`), arrêt automatique.

## Angle différenciant vs Top 3 concurrents
1. **Alerte Compatibilité & SGW** : distinction claire entre lecture moteur standard et fonctions avancées bloquées sur les modèles récents sans passerelle officielle.
2. **Transparence sur les abonnements cachés** : séparation nette entre valises 100 % sans abonnement et boîtiers à renouvellement annuel.
3. **Critères chiffrés sans blabla marketing** : pas de promesse miracle, explication honnête de ce qu'une valise grand public peut et ne peut pas faire.
4. **Mini-outil interactif dédié (`/selecteur-valise-obd2`)** : sélecteur 100 % navigateur (zéro API) qui oriente selon la marque, l'année (détection risque SGW), le besoin et le format souhaité.

## Affirmations interdites
- Zéro prix fixe ou décimal Amazon ; uniquement des tranches budgétaires larges avec mention indicative.
- Zéro note (`/5`, `/10`), étoile, nombre d'avis ou promesse de stock, livraison, retour ou Prime.
- Zéro faux test en atelier, zéro diplôme/statut de garagiste inventé, zéro garantie absolue de réussite au contrôle technique.
- Toute caractéristique absente de la fiche vérifiée reste notée `UNKNOWN` en préparation et jamais inventée (0 `[CHECK]` dans le build final).

## 3 phrases de ton
1. *« Avant de commander une valise OBD2, vérifiez deux points que les fiches marketing taisent souvent : la présence d'une passerelle SGW sur votre voiture et l'existence d'un abonnement annuel après la première année. »*
2. *« Un boîtier Bluetooth à petit budget suffit pour lire un code défaut moteur, mais il ne remplacera pas une valise multi-systèmes si vous devez diagnostiquer un voyant ABS ou lancer une régénération FAP. »*
3. *« Pour démarrer un diesel en plein hiver, regardez la cylindrée réellement supportée par le constructeur du booster plutôt que le seul chiffre d'ampérage de crête affiché sur la boîte. »*

## 5 pages stratégiques prioritaires (V1)
1. `/guides/meilleure-valise-diagnostic-obd2-francais`
2. `/guides/valise-diagnostic-peugeot-citroen-stellantis-sgw`
3. `/guides/valise-diagnostic-regeneration-fap`
4. `/guides/meilleur-booster-batterie-voiture-diesel`
5. `/selecteur-valise-obd2`
