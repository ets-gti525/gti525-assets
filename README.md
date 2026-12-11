# Ressources publiques des cahiers GTI525 (`gti525-assets`)

Ce dépôt est l'unique source publique des images et jeux de données chargés par les cahiers Google Colab du cours GTI525 (ÉTS Montréal).

## Politique de versionnement et d'immuabilité

- Chaque fichier publié dans `images/` et `data/` porte son numéro de version dans son nom (suffixe `-v1`, `-v2`, etc.).
- Les cahiers pointent toujours vers les URL absolues sur la branche `main` (`https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/...`).
- **Un fichier publié n'est jamais modifié, renommé ni supprimé.** Toute mise à jour crée un nouveau fichier (`-v2`, `-v3`, etc.), afin que les copies Google Drive existantes continuent de fonctionner sans bris.
- L'intégration continue vérifie à chaque envoi (`push` / `pull_request`) qu'aucun fichier existant sous `images/` ou `data/` n'a été modifié, renommé ou supprimé, et que chaque fichier respecte le suffixe `-vN`.

## Images des cahiers (`images/`)

| Fichier | URL brute sur `main` | Description | Cahiers |
| --- | --- | --- | --- |
| `images/01/dom-rendering-pipeline-v1.png` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/images/01/dom-rendering-pipeline-v1.png` | Transformation du code HTML en arbre DOM | 01 |
| `images/01/dom-tree-example-v1.png` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/images/01/dom-tree-example-v1.png` | Exemple d'arbre DOM issu d'une page HTML | 01 |
| `images/01/css-rule-syntax-v1.png` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/images/01/css-rule-syntax-v1.png` | Anatomie d'une règle CSS (sélecteur et déclarations) | 01 |
| `images/01/css-box-model-v1.png` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/images/01/css-box-model-v1.png` | Modèle de boîte CSS (`content`, `padding`, `border`, `margin`) | 01 |
| `images/01/vertical-menu-target-v1.png` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/images/01/vertical-menu-target-v1.png` | Aperçu cible du menu vertical (activité 2.3) | 01 |
| `images/01/webkit-rendering-flow-v1.png` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/images/01/webkit-rendering-flow-v1.png` | Processus de rendu du navigateur WebKit | 01 |
| `images/01/doggie-v1.svg` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/images/01/doggie-v1.svg` | Illustration d'un chien en promenade (Open Doodles, CC0) | 01 |
| `images/01/reading-v1.svg` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/images/01/reading-v1.svg` | Illustration d'une personne lisant un livre (Open Doodles, CC0) | 01 |
| `images/02/for-loop-diagram-v1.jpg` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/images/02/for-loop-diagram-v1.jpg` | Diagramme de flux d'une boucle `for` | 02 |
| `images/05/spa-fetch-flow-v1.png` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/images/05/spa-fetch-flow-v1.png` | Flux d'une application monopage (chargements et mises à jour JSON) | 05 |
| `images/06/call-stack-diagram-v1.png` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/images/06/call-stack-diagram-v1.png` | Schéma d'évolution de la pile d'appels (*call stack*) | 06 |
| `images/06/event-loop-v1.png` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/images/06/event-loop-v1.png` | Fonctionnement de la boucle d'événements (*event loop*) | 06 |

Les illustrations `images/01/doggie-v1.svg` (*Doggie*) et `images/01/reading-v1.svg` (*Reading*) proviennent de [Open Doodles](https://www.opendoodles.com/) (Pablo Stanley) sous licence **CC0** (domaine public, crédit facultatif).

## Jeux de données ouverts (`data/`)

Source : Ville de Montréal, portail des données ouvertes, licence **CC BY 4.0** (voir [DATA-LICENSE.md](DATA-LICENSE.md)).

| Fichier | URL brute sur `main` | Rôle | Cahiers |
| --- | --- | --- | --- |
| `data/compteurs-v1.csv` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/data/compteurs-v1.csv` | 8 compteurs de l'échantillon du cours (`id_compteur,nom,statut,latitude,longitude,annee`, CRLF, tous `Actif`) | 02, 03, 04, 06, 07, 08, 09, 11, 12 |
| `data/passages-v1.csv` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/data/passages-v1.csv` | `5 952` relevés horaires d'août 2025 (`8 x 31 x 24`, `603 266` passages, heure de pointe `17 h = 65 331`, CRLF) | 04, 06, 07, 08, 09, 11, 12 |
| `data/passages_extrait-v1.csv` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/data/passages_extrait-v1.csv` | Extrait de `144` lignes tiré de `passages-v1.csv` | 07, 09 |
| `data/arrondissements-v1.geojson` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/data/arrondissements-v1.geojson` | `34` arrondissements et villes liées (`nom`, `abrev`) | 04, 06, 11 |
| `data/compteurs-ville-v1.csv` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/data/compteurs-ville-v1.csv` | Copie intacte des `78` compteurs de la Ville (6 libellés réels de statut dont `En maintenance` et `EnMaintenance`) | 02 (exercice de nettoyage) |
| `data/sample-august-2025-summary-v1.json` | `https://raw.githubusercontent.com/ets-gti525/gti525-assets/main/data/sample-august-2025-summary-v1.json` | Synthèse vérifiée de l'échantillon du cours (`603 266` passages, `Berri1 : 178 119`, pointe `17 h : 65 331`) | Vérifications automatisées |

> Remarque : l'application web **MTL Vélo** construite pendant les séances utilise **le réseau complet (août 2025)** (`33 480` lignes, `45` compteurs actifs, `2 216 338` passages, heure de pointe `17 h = 230 897`), conservé dans le dépôt applicatif pour l'exécution hors ligne.
