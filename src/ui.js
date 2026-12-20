// ============================================================================
// ui.js
// Couche interface utilisateur : rendu DOM, formulaire, drag & drop.
// Cette couche ne connaît pas l'API : elle reçoit des données et expose des
// callbacks (handlers) que la couche métier branche sur les actions API.
// ============================================================================

const STATUSES = ["todo", "doing", "done"];

/**
 * Vide chaque colonne puis y insère les cartes filtrées par status.
 * Appelé après chaque modification de l'état (ajout, suppression, déplacement).
 */
export function renderBoard(tasks, handlers) {
  STATUSES.forEach((status) => {
    const zone = document.querySelector(`.dropzone[data-status="${status}"]`);
    zone.innerHTML = "";
    tasks
      .filter((t) => t.status === status)
      .forEach((task) => zone.appendChild(buildCard(task, handlers)));
  });
}

/**
 * Construit une carte de tâche (titre + description + boutons + drag).
 * On crée les éléments via createElement plutôt qu'innerHTML pour éviter
 * tout risque d'injection XSS si une tâche contient du HTML dans son titre.
 */
function buildCard(task, handlers) {
  const card = document.createElement("article");
  card.className = "task-card";
  card.draggable = true;
  card.dataset.id = task.id;
  // Bordure colorée selon la priorité (bonus optionnel)
  if (task.priority) card.dataset.priority = task.priority;

  const title = document.createElement("h3");
  title.textContent = task.title;

  const text = document.createElement("p");
  text.textContent = task.text || "";

  // --- Boutons d'action -----------------------------------------------------
  const actions = document.createElement("div");
  actions.className = "actions";

  const editBtn = document.createElement("button");
  editBtn.textContent = "Modifier";
  editBtn.addEventListener("click", () => {
    const newTitle = prompt("Nouveau titre :", task.title);
    if (newTitle === null) return; // Annulation utilisateur
    const newText = prompt("Nouvelle description :", task.text || "");
    if (newText === null) return;
    if (!newTitle.trim()) {
      handlers.onError("Le titre ne peut pas être vide.");
      return;
    }
    handlers.onUpdate(task.id, {
      title: newTitle.trim(),
      text: newText.trim(),
    });
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete";
  deleteBtn.textContent = "Supprimer";
  deleteBtn.addEventListener("click", () => {
    if (confirm(`Supprimer la tâche "${task.title}" ?`)) {
      handlers.onDelete(task.id);
    }
  });

  actions.append(editBtn, deleteBtn);

  // --- Drag & drop : événements émis depuis la carte ------------------------
  // dragstart : on stocke l'id de la tâche dans le dataTransfer.
  // C'est la seule info qu'on transmet à la zone de drop.
  card.addEventListener("dragstart", (e) => {
    card.classList.add("dragging");
    e.dataTransfer.setData("text/plain", String(task.id));
    e.dataTransfer.effectAllowed = "move";
  });
  card.addEventListener("dragend", () => card.classList.remove("dragging"));

  card.append(title, text, actions);
  return card;
}

/**
 * Active les zones de drop. On a besoin de :
 * - dragover  : preventDefault pour autoriser le drop (sinon ignoré par défaut)
 * - drop      : on lit l'id stocké au dragstart et on déclenche le callback
 */
export function bindDropzones(onDrop) {
  document.querySelectorAll(".dropzone").forEach((zone) => {
    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      zone.classList.add("drag-over");
    });
    zone.addEventListener("dragleave", () =>
      zone.classList.remove("drag-over")
    );
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("drag-over");
      // dataTransfer ne stocke que des strings -> on caste en number
      const id = Number(e.dataTransfer.getData("text/plain"));
      const newStatus = zone.dataset.status;
      if (id && newStatus) onDrop(id, newStatus);
    });
  });
}

/**
 * Branche le formulaire de création.
 * Validation côté client : titre obligatoire (gestion d'erreur utilisateur).
 */
export function bindForm(onCreate, onError) {
  const form = document.getElementById("task-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("task-title").value.trim();
    const text = document.getElementById("task-text").value.trim();
    const status = document.getElementById("task-status").value;
    const priority = document.getElementById("task-priority").value;
    if (!title) {
      onError("Le titre est obligatoire.");
      return;
    }
    onCreate({ title, text, status, priority });
    form.reset();
  });
}

/**
 * Bouton de bascule du thème clair/sombre (bonus).
 * Le choix est persisté dans localStorage pour rester actif au rechargement.
 */
export function bindThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    btn.textContent = theme === "dark" ? "☀️ Clair" : "🌙 Sombre";
  };
  apply(localStorage.getItem("theme") || "light");
  btn.addEventListener("click", () => {
    const next =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    apply(next);
  });
}

/**
 * Affiche une bannière d'erreur temporaire (4 s) en haut de page.
 */
export function showError(message) {
  const banner = document.getElementById("error-banner");
  banner.textContent = message;
  banner.classList.remove("hidden");
  setTimeout(() => banner.classList.add("hidden"), 4000);
}
