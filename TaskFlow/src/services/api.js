import axios from 'axios';

// Adresse de l'API taskflow-api.
// À mettre à jour si l'ordinateur change de réseau Wi-Fi.
const API_URL = 'http://192.168.1.154:3000/api';

// Instance axios partagée par toute l'application.
const api = axios.create({
  baseURL: API_URL,
  timeout: 5000, // au-delà de 5s sans réponse, on considère que l'API est injoignable
  headers: { 'Content-Type': 'application/json' },
});

// Transforme toute erreur axios en Error avec un message lisible, prêt à être affiché.
api.interceptors.response.use(
  (reponse) => reponse,
  (erreur) => {
    let message;
    if (erreur.response) {
      message = erreur.response.data?.erreur ?? `Erreur ${erreur.response.status}`;
    } else {
      message = "Impossible de joindre le serveur. Vérifiez que l'API est démarrée.";
    }
    return Promise.reject(new Error(message));
  }
);

// GET /taches : toutes les tâches (avec le nom de leur catégorie).
export async function getTaches() {
  const reponse = await api.get('/taches');
  return reponse.data;
}

// GET /taches/:id : une seule tâche.
export async function getTache(id) {
  const reponse = await api.get(`/taches/${id}`);
  return reponse.data;
}

// POST /taches : crée une tâche et renvoie la tâche créée.
export async function creerTache(tache) {
  const reponse = await api.post('/taches', tache);
  return reponse.data;
}

// PUT /taches/:id : modifie les champs envoyés et renvoie la tâche à jour.
export async function modifierTache(id, modifications) {
  const reponse = await api.put(`/taches/${id}`, modifications);
  return reponse.data;
}

// DELETE /taches/:id : supprime la tâche (rien à renvoyer, l'API répond 204).
export async function supprimerTache(id) {
  await api.delete(`/taches/${id}`);
}

// GET /categories : les catégories disponibles (pour le formulaire d'ajout).
export async function getCategories() {
  const reponse = await api.get('/categories');
  return reponse.data;
}
