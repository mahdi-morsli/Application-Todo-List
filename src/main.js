// ============================================================================
// main.js
// Couche logique métier : orchestre data-access (API) et ui (DOM).
// Maintient l'état des tâches en mémoire pour éviter de recharger toute la
// liste depuis l'API à chaque action utilisateur.
// ============================================================================

import * as api from "./data-access.js";
import * as ui from "./ui.js";

// État local : copie des tâches synchronisée avec l'API
let tasks = [];

// Handlers passés à l'UI pour qu'elle déclenche les actions métier
const handlers = {
  onUpdate: updateTask,
  onDelete: deleteTask,
  onError: ui.showError,
};

// Déclenche un nouveau rendu basé sur l'état courant
function refresh() {
  ui.renderBoard(tasks, handlers);
}

// Chargement initial : récupère les tâches depuis l'API
async function load() {
  try {
    tasks = await api.fetchTasks();
    refresh();
  } catch (err) {
    ui.showError(`Impossible de charger les tâches : ${err.message}`);
  }
}

// CREATE : on ajoute la tâche créée par le serveur (avec son id) à l'état local
async function createTask(data) {
  try {
    const created = await api.createTask(data);
    tasks.push(created);
    refresh();
  } catch (err) {
    ui.showError(`Création impossible : ${err.message}`);
  }
}

// UPDATE : on remplace la tâche modifiée dans l'état local
async function updateTask(id, patch) {
  try {
    const updated = await api.updateTask(id, patch);
    tasks = tasks.map((t) => (t.id === id ? updated : t));
    refresh();
  } catch (err) {
    ui.showError(`Modification impossible : ${err.message}`);
  }
}

// DELETE : on retire la tâche de l'état local après confirmation API
async function deleteTask(id) {
  try {
    await api.deleteTask(id);
    tasks = tasks.filter((t) => t.id !== id);
    refresh();
  } catch (err) {
    ui.showError(`Suppression impossible : ${err.message}`);
  }
}

/**
 * Appelé par le drag & drop : si la colonne change, on PATCH le status.
 * Si la tâche est droppée dans sa colonne d'origine, on ne fait rien (économie
 * d'un appel réseau).
 */
function moveTask(id, newStatus) {
  const task = tasks.find((t) => t.id === id);
  if (!task || task.status === newStatus) return;
  updateTask(id, { status: newStatus });
}

// --- Initialisation ---------------------------------------------------------
ui.bindForm(createTask, ui.showError);
ui.bindDropzones(moveTask);
ui.bindThemeToggle();

// Filets de sécurité : capturent les erreurs JS et promesses non gérées
window.addEventListener("error", (e) =>
  ui.showError(`Erreur JS : ${e.message}`)
);
window.addEventListener("unhandledrejection", (e) =>
  ui.showError(`Erreur asynchrone : ${e.reason?.message || e.reason}`)
);

load();
