
import { addSerie } from "../data/store.js";
import { grnrefil, appliquerFiltres } from "./filters.js";

export function initForm() {
    const form = document.getElementById("formulaire-serie");

    form.addEventListener("submit", e => {
        e.preventDefault();

        const nom = document.getElementById("nom").value.trim();

        const langue = document.getElementById("langue").value;

        const genres = document.getElementById("genres")
            .value.split(",")
            .map(genre => genre.trim())
            .filter(Boolean);

        const description = document.getElementById("description")
            .value.trim();

        document.getElementById("erreur-nom").textContent =
            nom ? "" : "Le nom est obligatoire.";

        document.getElementById("erreur-genres").textContent =
            genres.length ? "" : "Indique au moins un genre.";

        if (!nom || genres.length === 0) return;

        const nouvelleSerie = {
            id: Date.now(),
            name: nom,
            Langue: langue,
            genres: genres,
            summary: description,
            image: null,
            isLocal: true
        };

        addSerie(nouvelleSerie);

        form.reset();

        grnrefil();
        appliquerFiltres();
    });
}

