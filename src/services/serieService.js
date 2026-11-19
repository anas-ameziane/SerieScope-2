
import api from "./api.js";

export async function getAll() {
    const response = await api.get("/series");
    return response.data;
}

export async function ajouter(nouvelleSerie) {
    const response = await api.post("/series", nouvelleSerie);
    return response.data;
}