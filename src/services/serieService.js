<<<<<<< HEAD
// Service des séries : seule couche qui parle à l'API.
// Chaque fonction renvoie les données utiles ou lève une erreur normalisée (voir api.js).

import api, { normaliserErreur } from "./api.js";

/**
 * GET /series : liste, recherche et filtres côté serveur.
 * Les critères vides ne sont pas envoyés.
 * `signal` permet d'annuler la requête (AbortController).
 */
export async function getAll(criteres = {}, { signal } = {}) {
    try {
        const params = {};

        if (criteres.name) params.name = criteres.name;
        if (criteres.genre) params.genre = criteres.genre;
        if (criteres.language) params.language = criteres.language;

        const response = await api.get("/series", { params, signal });
        return response.data;
    } catch (error) {
        throw normaliserErreur(error);
    }
}

/** GET /series/:id : lit une série. */
export async function getById(id) {
    try {
        const response = await api.get(`/series/${id}`);
        return response.data;
    } catch (error) {
        throw normaliserErreur(error);
    }
}

/** POST /series : crée une série (réponse 201). */
export async function create(serie) {
    try {
        const response = await api.post("/series", serie);
        return response.data;
    } catch (error) {
        throw normaliserErreur(error);
    }
}

/**
 * PATCH /series/:id : modifie uniquement les champs envoyés.
 * PATCH plutôt que PUT : le formulaire ne gère que le nom, la langue, les genres
 * et le résumé. Un PUT remplacerait toute la fiche et effacerait l'image,
 * la note, les dates et le site officiel.
 */
export async function update(id, champs) {
    try {
        const response = await api.patch(`/series/${id}`, champs);
        return response.data;
    } catch (error) {
        throw normaliserErreur(error);
    }
}

/** DELETE /series/:id : supprime une série (réponse 204, sans contenu). */
export async function remove(id) {
    try {
        await api.delete(`/series/${id}`);
    } catch (error) {
        throw normaliserErreur(error);
    }
}
=======

import api from "./api.js";

export async function getAll() {
    const response = await api.get("/series");
    return response.data;
}

export async function ajouter(nouvelleSerie) {
    const response = await api.post("/series", nouvelleSerie);
    return response.data;
}
>>>>>>> eb1a08dbf6b25b4ab87c69f4fa14dfc008b89dc0
