
import { state } from "../data/store.js";
import { afficherSeries } from "./cards.js";

const inptRecherche = document.getElementById("recherche");
const filtreGenre = document.getElementById("filtre-genre");
const filtreLangue = document.getElementById("filtre-langue");

export function grnrefil() {
    const valeurGenre = filtreGenre.value;
    const valeurLangue = filtreLangue.value;

    const genres = new Set();
    const langues = new Set();

    state.series.forEach(serie => {

        (serie.genres || []).forEach(genre => {
            genres.add(genre);
        });

        if (serie.Langue) {
            langues.add(serie.Langue);
        }
    });

    filtreGenre.replaceChildren(
        new Option("Tous les genres", "")
    );

    genres.forEach(genre => {
        filtreGenre.add(new Option(genre, genre));
    });

    filtreGenre.value = genres.has(valeurGenre)
        ? valeurGenre
        : "";

    filtreLangue.replaceChildren(
        new Option("Toutes les langues", "")
    );

    langues.forEach(langue => {
        filtreLangue.add(new Option(langue, langue));
    });

    filtreLangue.value = langues.has(valeurLangue)
        ? valeurLangue
        : "";
}

export function appliquerFiltres() {
    const terme = inptRecherche.value.trim().toLowerCase();

    const genre = filtreGenre.value;
    const langue = filtreLangue.value;

    const resultat = state.series.filter(serie => {

        const correspondNom = serie.name
            .toLowerCase()
            .includes(terme);

        const correspondGenre =
            !genre || (serie.genres || []).includes(genre);

        const correspondLangue =
            !langue || serie.Langue === langue;

        return correspondNom &&
            correspondGenre &&
            correspondLangue;
    });

    afficherSeries(resultat);
}
