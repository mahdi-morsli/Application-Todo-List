// ============================================================================
// data-access.js
// Couche d'accès aux données : seule couche en contact avec l'API JSON Server.
// Toutes les fonctions retournent une Promise et lèvent une Error en cas
// d'échec HTTP, ce qui permet à la couche métier de centraliser la gestion
// des erreurs.
// ============================================================================

const API_URL = "http://localhost:3000/tasks";

/**
 * Wrapper générique autour de fetch.
 * - Ajoute automatiquement le header Content-Type JSON
 * - Convertit les statuts HTTP >= 400 en exceptions
 * - Gère le cas DELETE (réponse 204 sans body)
 */
async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status} : ${response.statusText}`);
  }
  // 204 No Content : la réponse n'a pas de corps JSON à parser
  return response.status === 204 ? null : response.json();
}

// Récupère la liste complète des tâches
export function fetchTasks() {
  return request(API_URL);
}

// Crée une nouvelle tâche (l'id est généré côté JSON Server)
export function createTask(task) {
  return request(API_URL, {
    method: "POST",
    body: JSON.stringify(task),
  });
}

// Met à jour une tâche existante.
// On utilise PATCH (et non PUT) pour n'envoyer que les champs modifiés.
// Exemple : pour un drag & drop, on n'envoie que { status: "doing" }.
export function updateTask(id, patch) {
  return request(`${API_URL}/${id}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });
}

// Supprime une tâche par son id
export function deleteTask(id) {
  return request(`${API_URL}/${id}`, { method: "DELETE" });
}
