<<<<<<< HEAD
// Barre de recherche et de filtres : lecture et écriture des champs.
// Le filtrage lui-même est fait par le serveur (GET /series?name=&genre=&language=).

function champs() {
    return {
        recherche: document.getElementById("recherche"),
        genre: document.getElementById("filtre-genre"),
        langue: document.getElementById("filtre-langue")
    };
}

function remplirListe(select, libelleTous, valeurs, valeurActuelle) {
    select.replaceChildren(new Option(libelleTous, ""));

    valeurs.forEach(valeur => {
        select.add(new Option(valeur, valeur));
    });

    // Si la valeur choisie n'existe plus (dernière série de ce genre supprimée), on revient à « Tous ».
    select.value = valeurs.includes(valeurActuelle) ? valeurActuelle : "";
}

/** Reconstruit les deux listes déroulantes en conservant la sélection en cours. */
export function remplirFiltres(genres, langues) {
    const { genre, langue } = champs();

    remplirListe(genre, "Tous les genres", genres, genre.dataset.voulu ?? genre.value);
    remplirListe(langue, "Toutes les langues", langues, langue.dataset.voulu ?? langue.value);

    delete genre.dataset.voulu;
    delete langue.dataset.voulu;
}

/** Critères saisis par l'utilisateur, au format attendu par l'API. */
export function lireCriteres() {
    const { recherche, genre, langue } = champs();

    return {
        name: recherche.value.trim(),
        genre: genre.value,
        language: langue.value
    };
}

/**
 * Reporte des critères (restaurés du LocalStorage) dans les champs.
 * Les listes sont encore vides à ce moment : la valeur voulue est mise de côté
 * et appliquée par remplirFiltres() dès que les options sont connues.
 */
export function afficherCriteres(criteres) {
    const { recherche, genre, langue } = champs();

    recherche.value = criteres.name || "";
    genre.dataset.voulu = criteres.genre || "";
    langue.dataset.voulu = criteres.language || "";
}

export function viderCriteres() {
    const { recherche, genre, langue } = champs();

    recherche.value = "";
    genre.value = "";
    langue.value = "";

    delete genre.dataset.voulu;
    delete langue.dataset.voulu;
=======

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
>>>>>>> eb1a08dbf6b25b4ab87c69f4fa14dfc008b89dc0
}
