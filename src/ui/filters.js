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
}
