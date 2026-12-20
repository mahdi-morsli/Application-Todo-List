# Todo Kanban — Projet fil rouge CIN1

Application web de gestion de tâches sous forme de tableau Kanban interactif (à faire / en cours / terminé), avec drag & drop et persistance via JSON Server.

## Membres du groupe
- Mahdi Morsli
- Wissem Boutabia

## Fonctionnement

### Prérequis
- Node.js installé

### Installation
```bash
npm install
```

### Lancement
Dans deux terminaux séparés :

```bash
# Terminal 1 — API JSON Server (port 3000)
npm run api

# Terminal 2 — serveur statique pour l'app (port 3000 par défaut de serve, sinon 5000)
npm start
```

Puis ouvrir l'URL affichée par `serve` dans le navigateur.

> Alternative simple : ouvrir `index.html` via une extension type Live Server (VS Code), pendant que `npm run api` tourne.

## Fonctionnalités

- **CRUD complet** sur les tâches (créer, lire, modifier, supprimer)
- **Tableau Kanban** à 3 colonnes : `todo`, `doing`, `done`
- **Drag & Drop** entre colonnes (mise à jour automatique du statut)
- **Persistance** via JSON Server (fichier `db.json`)
- **Gestion d'erreurs** : utilisateur (champ vide), HTTP, JS globales
- **Responsive** : passage en une colonne sur mobile

## Choix techniques

| Choix | Justification |
|---|---|
| JS natif (ES6 modules) | Conforme aux contraintes du sujet, pas de framework |
| JSON Server | Imposé par le sujet, simulation d'API REST |
| Architecture en 3 couches | Séparation `data-access.js` / `ui.js` / `main.js` (logique métier) |
| Drag & Drop natif HTML5 | Pas de dépendance externe |
| `PATCH` au lieu de `PUT` | Mises à jour partielles (uniquement le champ modifié) |

## Structure du projet

```
app/
├── index.html
├── styles.css
├── db.json              # base de données JSON Server
├── package.json
├── src/
│   ├── data-access.js   # appels HTTP (fetch)
│   ├── ui.js            # rendu DOM, drag & drop, formulaire
│   └── main.js          # logique métier, orchestration
├── README.md
└── JOURNAL.md
```

## Modèle de données

```js
{
  id: number,
  title: string,
  text: string,
  status: "todo" | "doing" | "done"
}
```
