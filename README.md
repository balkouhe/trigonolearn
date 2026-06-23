# TrigonoLearn

**Application web éducative pour apprendre la trigonométrie** (cosinus, sinus, tangente) au niveau **3ᵉ année collège (3AC)**. Interface 100 % en français, entièrement interactive, qui fonctionne **dans le navigateur sans aucun serveur** — idéale pour un hébergement statique gratuit (GitHub Pages).

L'élève passe un **test de niveau**, suit **7 modules de cours interactifs** que **l'enseignant ouvre au fil des séances** (via un code donné en classe), puis valide ses acquis avec un **test final** et exporte ses résultats en **PDF** (ou les partage par lien).

---

## ✨ Fonctionnalités

- **Diagnostic de niveau** : 8 questions sur les pré-requis (Pythagore, fractions, proportions) avec analyse des points forts / faibles.
- **7 modules de cours** : vocabulaire, cos/sin/tan, calcul de longueur, calcul d'angle, relations, valeurs remarquables, angles complémentaires.
- **Schémas SVG interactifs** (dessinés à la main, sans librairie de dessin) :
  - **TriangleCurseur** — un curseur d'angle 0→90° qui met à jour cos/sin/tan en direct.
  - **CercleTrigo** — le cercle trigonométrique où `cos²x + sin²x` reste toujours égal à 1.
  - **TriangleVocabulaire** — clic sur un angle pour colorer opposé / adjacent.
  - **TableauRemarquable** — tableau 0/30/45/60/90 cliquable avec le triangle correspondant.
  - **TriangleStatique** — triangles paramétrables pour illustrer les énoncés.
- **Correction immédiate** avec feedback pédagogique pour chaque exercice.
- **Déverrouillage piloté par l'enseignant** : chaque section s'ouvre avec un **code donné en classe** ; **progression sauvegardée** (localStorage).
- **Export PDF** (jsPDF) : récapitulatif **nominatif** (nom de l'élève) incluant le **détail de toutes les réponses** (corrigé : réponse de l'élève, juste/faux, bonne réponse), avec pagination automatique — et **partage par lien** (résultats encodés dans l'URL).
- **Responsive** (mobile / desktop) et **accessible** (focus clavier visible, contrastes, `aria-*`).

---

## 👩‍🏫 Utilisation en classe (déverrouillage par l'enseignant)

L'application reproduit le déroulé réel d'un cours :

1. L'enseignant **explique une section** pendant la séance.
2. Il **donne oralement le code** de cette section aux élèves.
3. Chaque élève saisit le code **sur la tuile verrouillée** → la section s'ouvre pour
   s'entraîner (l'état est mémorisé sur son appareil).
4. À la fin du parcours, l'enseignant donne le code du **test final** (épreuve notée).

**Espace enseignant** : un lien discret en bas de l'accueil ouvre un panneau **protégé par
un code enseignant** qui liste tous les codes de section (pour les donner en classe), plus
des outils (« tout déverrouiller » pour une démonstration, « réinitialiser »).

**Modifier les codes** : tous les codes (sections + code enseignant) sont dans un seul
fichier — [`src/data/codes.js`](src/data/codes.js). Change-les puis redéploie. Les codes
sont **insensibles à la casse, aux espaces et aux tirets** (`vocab 12` = `VOCAB12`).

> ⚠️ **Limite (app statique).** Sans serveur, les codes vivent côté navigateur : ils servent
> à **organiser la classe**, pas à une sécurité forte. Le panneau qui les affiche est tout de
> même protégé par le code enseignant pour ne pas les exposer aux élèves.

> Codes par défaut (à changer) : `VOCAB12`, `RATIO34`, `COTE56`, `ANGLE78`, `CERCLE21`,
> `EXACT43`, `DUO65`, `EXAMEN90` (test final) — code enseignant : `PROF2026`.

---

## 🏗️ Architecture en 3 couches

Le code sépare strictement les trois couches — c'est un critère central du projet.

```
src/
├── core/                  ── COUCHE MÉTIER (JS pur, sans React, testée) ──
│   ├── trigo.js           # calculs trigo (deg↔rad, cos/sin/tan, arc-fonctions, valeurs remarquables)
│   ├── format.js          # parsing/formatage des nombres à la française
│   ├── scoring.js         # correction (qcm / saisie ±tolérance / vrai-faux) + scoring
│   ├── diagnostic.js      # analyse du test de niveau (points forts/faibles par thème)
│   ├── questionEngine.js  # chargement des questions + résolution du test final
│   ├── access.js          # vérification des codes de déverrouillage
│   ├── progression.js     # statut des sections (verrouillé / disponible / terminé)
│   ├── pdf.js             # export PDF (jsPDF)
│   ├── share.js           # encodage/décodage des résultats dans l'URL
│   └── *.test.js          # tests unitaires (Vitest)
│
├── data/                  ── COUCHE DONNÉES ──
│   ├── questions.json     # banque de questions (source de vérité, statique)
│   ├── modules.js         # métadonnées des 7 modules + contenu des cours
│   ├── codes.js           # codes de déverrouillage (modifiables par l'enseignant)
│   └── storage.js         # service localStorage (profil élève + sections ouvertes)
│
├── components/            ── COUCHE PRÉSENTATION (réutilisable) ──
│   ├── ui/                # Header, ProgressBar, Button, Pill, CoursBlocs, RichText…
│   ├── schemas/           # les schémas SVG interactifs + SchemaRenderer
│   └── question/          # QcmOptions, SaisieNumerique, FeedbackBox, SerieQuestions…
│
├── screens/              ── COUCHE PRÉSENTATION (écrans) ──
│   ├── Accueil · Diagnostic · DiagnosticResultat
│   ├── ModuleCours · ModuleExercices · ModuleResultat
│   ├── TestFinal · TestFinalResultat · PartageVue
│   └── EspaceEnseignant  # panneau enseignant (codes), protégé par mot de passe
│
├── hooks/useProfil.jsx    # état global du profil (Context) + persistance
└── App.jsx                # routeur d'écrans (machine à états)
```

**Principe :** la couche métier (`core/`) ne connaît ni React, ni le DOM, ni localStorage. Elle est composée de fonctions pures, donc facile à tester. Les composants (couche présentation) consomment cette logique ; le service `storage.js` isole le seul point d'accès à localStorage.

---

## 🧰 Stack technique

| Besoin | Choix | Pourquoi |
|---|---|---|
| Build / dev | **Vite + React** (JavaScript) | rapide, simple, sortie 100 % statique |
| Style | **Tailwind CSS** | reproduction fidèle de la maquette validée |
| Schémas | **SVG pur** | aucune librairie de dessin, calculs exacts |
| Persistance | **localStorage** | aucun backend, aucune base de données |
| Export | **jsPDF** | PDF généré côté client (chargé à la demande) |
| Tests | **Vitest** | la couche métier est testée (80 tests) |
| Déploiement | **GitHub Actions → Pages** | gratuit, automatique à chaque push |

---

## 🚀 Installation et lancement en local

Pré-requis : **Node.js ≥ 18** et npm.

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev          # → http://localhost:5173

# 3. Lancer les tests de la couche métier
npm test

# 4. Construire la version de production (dossier dist/)
npm run build
npm run preview      # prévisualiser le build
```

---

## 🌐 Déploiement sur GitHub Pages (gratuit)

Le projet est configuré pour se déployer **automatiquement** via GitHub Actions
(le workflow se trouve dans [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).

> **Note sur la configuration Vite.** Dans [`vite.config.js`](vite.config.js), `base: './'`
> utilise des chemins **relatifs**. L'application fonctionne donc quel que soit le nom du
> dépôt (`https://<utilisateur>.github.io/<dépôt>/`), sans avoir à coder ce nom en dur.

### Étapes exactes

1. **Créer un dépôt GitHub** (par ex. `trigonolearn`), vide, sur ton compte.

2. **Pousser le code** (depuis le dossier de ce projet) :
   ```bash
   git init
   git add .
   git commit -m "Première version de TrigonoLearn"
   git branch -M main
   git remote add origin https://github.com/<TON-UTILISATEUR>/trigonolearn.git
   git push -u origin main
   ```

3. **Activer GitHub Pages** : sur GitHub, va dans
   **Settings → Pages → Build and deployment → Source** et choisis **« GitHub Actions »**.

4. À chaque `git push` sur `main`, le workflow **teste, construit et déploie** le site.
   Suis la progression dans l'onglet **Actions** du dépôt.

5. **URL finale attendue :**
   ```
   https://<TON-UTILISATEUR>.github.io/trigonolearn/
   ```
   (le lien exact apparaît aussi à la fin du job de déploiement, dans l'onglet Actions).

---

## 🧪 Tests

La couche métier est couverte par **Vitest** (`npm test`) :
calculs trigonométriques, correction/scoring, diagnostic, progression,
moteur de questions, persistance, partage et export. Les schémas SVG interactifs
ont également des tests de rendu/interaction.

---

## 📚 Contenu pédagogique

La banque de questions ([`src/data/questions.json`](src/data/questions.json)) est inspirée
du programme de 3ᵉ année collège (sources : Yvan Monka, BOUTAYEB, BENNASSER, « Outils pour
le triangle rectangle »). Exercices originaux, valeurs numériques vérifiées, aucune
reproduction verbatim.

---

*Projet de fin d'études — application éducative de trigonométrie.*
