<<<<<<< HEAD
// État de l'application.
// Les séries viennent toujours du serveur : elles ne sont jamais enregistrées dans le navigateur.
// Seuls les critères de recherche et de filtre sont mémorisés dans le LocalStorage.

const CLE_CRITERES = "seriescope:criteres";

const CRITERES_VIDES = {
    name: "",
    genre: "",
    language: ""
};

export const state = {
    series: [],   // séries affichées (résultat de la dernière requête)
    genres: [],   // tous les genres du catalogue, sans doublons
    langues: [],  // toutes les langues du catalogue, sans doublons
    criteres: { ...CRITERES_VIDES }
=======

export const state = {
    series: [],
    activeFilters: {
        search: "",
        genre: "",
        langue: ""
    }
>>>>>>> eb1a08dbf6b25b4ab87c69f4fa14dfc008b89dc0
};

export function setSeries(series) {
    state.series = series;
}

<<<<<<< HEAD
export function trouverSerie(id) {
    return state.series.find(serie => serie.id === id) || null;
}

/** Calcule les listes de genres et de langues à partir du catalogue complet. */
export function setOptions(toutesLesSeries) {
    const genres = new Set();
    const langues = new Set();

    toutesLesSeries.forEach(serie => {
        (serie.genres || []).forEach(genre => genres.add(genre));

        if (serie.language) {
            langues.add(serie.language);
        }
    });

    const trier = valeurs =>
        [...valeurs].sort((a, b) => a.localeCompare(b, "fr", { sensitivity: "base" }));

    state.genres = trier(genres);
    state.langues = trier(langues);
}

/** Met à jour les critères actifs et les enregistre dans le LocalStorage. */
export function setCriteres(criteres) {
    state.criteres = {
        name: String(criteres.name || "").trim(),
        genre: String(criteres.genre || ""),
        language: String(criteres.language || "")
    };

    try {
        localStorage.setItem(CLE_CRITERES, JSON.stringify(state.criteres));
    } catch (error) {
        // LocalStorage indisponible (navigation privée, quota) : on continue sans mémoriser.
    }
}

/** Relit les critères enregistrés lors de la visite précédente. */
export function restaurerCriteres() {
    let enregistres = null;

    try {
        enregistres = JSON.parse(localStorage.getItem(CLE_CRITERES));
    } catch (error) {
        enregistres = null;
    }

    const valides = enregistres && typeof enregistres === "object" ? enregistres : {};

    state.criteres = {
        name: typeof valides.name === "string" ? valides.name : "",
        genre: typeof valides.genre === "string" ? valides.genre : "",
        language: typeof valides.language === "string" ? valides.language : ""
    };

    return state.criteres;
}

export function criteresActifs() {
    const { name, genre, language } = state.criteres;
    return Boolean(name || genre || language);
=======
export function addSerie(serie) {
    state.series.unshift(serie);
    saveLocalSeries();
}

export function getLocalSeries() {
    return JSON.parse(localStorage.getItem("localSeries")) || [];
}

export function saveLocalSeries() {
    const localSeries = state.series.filter(serie => serie.isLocal);

    localStorage.setItem(
        "localSeries",
        JSON.stringify(localSeries)
    );
>>>>>>> eb1a08dbf6b25b4ab87c69f4fa14dfc008b89dc0
}
