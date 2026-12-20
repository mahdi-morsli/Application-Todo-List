# Journal de suivi

## Feuille de route

| Étape | Description | Responsable | État |
|---|---|---|---|
| 1 | Setup projet (structure, JSON Server, HTML/CSS de base) | Mahdi + Wissem | ✅ |
| 2 | Todo List : CRUD + affichage liste | Mahdi | ✅ |
| 3 | Passage en Kanban (3 colonnes par status) | Wissem | ✅ |
| 4 | Drag & drop entre colonnes | Mahdi | ✅ |
| 5 | Persistance complète via API JSON Server | Wissem | ✅ |
| 6 | Gestion d'erreurs (utilisateur, HTTP, JS) | Mahdi + Wissem | ✅ |
| 7 | Responsive mobile + thème sombre + priorités (bonus) | Wissem | ✅ |
| 8 | Rédaction README + JOURNAL | Mahdi + Wissem | ✅ |
| 9 | Préparation soutenance | Mahdi + Wissem | 🔜 |

## Répartition des tâches
- **Mahdi Morsli** : couche UI (rendu DOM, drag & drop), formulaire, gestion d'erreurs côté affichage
- **Wissem Boutabia** : couche data-access (fetch API), logique métier (main.js), styles CSS, bonus

## Journal

### Séance 1 — Mise en place
- Création de la structure de dossiers
- Mise en place de JSON Server avec un `db.json` d'exemple
- HTML de base avec 3 colonnes + formulaire d'ajout

### Séance 2 — CRUD et Kanban
- Implémentation des appels API (GET, POST, PATCH, DELETE)
- Rendu des cartes filtrées par `status` dans la bonne colonne
- Boutons Modifier / Supprimer fonctionnels

### Séance 3 — Drag & drop
- Utilisation de l'API HTML5 native (`dragstart`, `dragover`, `drop`)
- Mise à jour du `status` lors du drop + appel PATCH
- Effet visuel sur la zone survolée (`drag-over`)

### Séance 4 — Robustesse et finitions
- Gestion d'erreurs HTTP centralisée dans `data-access.js`
- Bannière d'erreur utilisateur (champ vide, échec réseau)
- Listeners globaux `error` et `unhandledrejection`
- Responsive mobile (1 colonne sous 768px)

## Problèmes rencontrés

- **CORS au démarrage** : résolu en lançant l'app via un serveur statique (et non `file://`), sinon les `fetch` vers `localhost:3000` échouent.
- **`id` retourné en string par JSON Server selon version** : on caste systématiquement en `Number` dans le drag & drop pour comparer aux ids existants.
- **Drag & drop instable** sur certains navigateurs si `e.preventDefault()` manque sur `dragover` — corrigé.
