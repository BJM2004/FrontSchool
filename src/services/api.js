const API_BASE_URL = "http://localhost:3001";

// Helper pour les requêtes
const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const config = {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ message: "Erreur serveur" }));
    throw new Error(error.message || "Erreur lors de la requête");
  }

  return response.json();
};

// API Services pour chaque entité
export const etudiantService = {
  getAll: () => request("/etudiants"),
  getOne: (id) => request(`/etudiants/${id}`),
  getByMatricule: (matricule) => request(`/etudiants/matricule/${matricule}`),
  create: (data) =>
    request("/etudiants", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/etudiants/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: (id) => request(`/etudiants/${id}`, { method: "DELETE" }),
};

export const professeurService = {
  getAll: () => request("/professeurs"),
  getOne: (id) => request(`/professeurs/${id}`),
  create: (data) =>
    request("/professeurs", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/professeurs/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: (id) => request(`/professeurs/${id}`, { method: "DELETE" }),
};

export const departementService = {
  getAll: () => request("/departements"),
  getOne: (id) => request(`/departements/${id}`),
  create: (data) =>
    request("/departements", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/departements/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: (id) => request(`/departements/${id}`, { method: "DELETE" }),
};

export const axeService = {
  getAll: () => request("/axes"),
  getOne: (id) => request(`/axes/${id}`),
  create: (data) =>
    request("/axes", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/axes/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  delete: (id) => request(`/axes/${id}`, { method: "DELETE" }),
};

export const promotionService = {
  getAll: () => request("/promotions"),
  getOne: (id) => request(`/promotions/${id}`),
  create: (data) =>
    request("/promotions", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/promotions/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: (id) => request(`/promotions/${id}`, { method: "DELETE" }),
};

export const semestreService = {
  getAll: () => request("/semestres"),
  getOne: (id) => request(`/semestres/${id}`),
  create: (data) =>
    request("/semestres", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/semestres/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: (id) => request(`/semestres/${id}`, { method: "DELETE" }),
};

export const matiereService = {
  getAll: () => request("/matieres"),
  getOne: (id) => request(`/matieres/${id}`),
  create: (data) =>
    request("/matieres", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/matieres/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  delete: (id) => request(`/matieres/${id}`, { method: "DELETE" }),
  assignToEtudiant: (matiereId, etudiantId) =>
    request(`/matieres/${matiereId}/etudiants/${etudiantId}`, {
      method: "POST",
    }),
  unassignFromEtudiant: (matiereId, etudiantId) =>
    request(`/matieres/${matiereId}/etudiants/${etudiantId}`, {
      method: "DELETE",
    }),
  updateNotes: (matiereId, etudiantId, data) =>
    request(`/matieres/${matiereId}/etudiants/${etudiantId}/notes`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
};

export const parentService = {
  getAll: () => request("/parents"),
  getOne: (id) => request(`/parents/${id}`),
  create: (data) =>
    request("/parents", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/parents/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  delete: (id) => request(`/parents/${id}`, { method: "DELETE" }),
  linkToEtudiant: (parentId, etudiantId) =>
    request(`/parents/${parentId}/etudiants/${etudiantId}`, { method: "POST" }),
  unlinkFromEtudiant: (parentId, etudiantId) =>
    request(`/parents/${parentId}/etudiants/${etudiantId}`, {
      method: "DELETE",
    }),
};

export const detteService = {
  getAll: () => request("/dettes"),
  getOne: (id) => request(`/dettes/${id}`),
  getByEtudiant: (etudiantId) => request(`/dettes/etudiant/${etudiantId}`),
  create: (data) =>
    request("/dettes", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/dettes/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  delete: (id) => request(`/dettes/${id}`, { method: "DELETE" }),
};

export const paiementService = {
  getAll: () => request("/paiements"),
  getOne: (id) => request(`/paiements/${id}`),
  create: (data) =>
    request("/paiements", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/paiements/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: (id) => request(`/paiements/${id}`, { method: "DELETE" }),
};

export const authService = {
  login: (data) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(data) }),
};
