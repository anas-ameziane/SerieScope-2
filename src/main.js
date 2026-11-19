
import { getAll } from "./services/serieService.js";

import {
    setSeries,
    getLocalSeries
} from "./data/store.js";

import {
    grnrefil,
    appliquerFiltres
} from "./ui/filters.js";

import { initForm } from "./ui/form.js";
import { notify } from "./ui/notify.js";

function initApp() {

    const recherche = document.getElementById("recherche");
    const filtreGenre = document.getElementById("filtre-genre");
    const filtreLangue = document.getElementById("filtre-langue");
    const boutonReset = document.getElementById("reinitialiser-filtres");

    const elements = {
        recherche,
        filtreGenre,
        filtreLangue,
        boutonReset
    };

    for (const [nom, element] of Object.entries(elements)) {
        if (!element) {
            console.error(`Élément HTML introuvable : ${nom}`);
            return;
        }
    }

    async function fetchData() {
        try {

            const series = await getAll();

            const seriesNormalisees = series.map(serie => ({
                ...serie,
                Langue: serie.Langue || serie.language || ""
            }));

            const seriesLocales = getLocalSeries().map(serie => ({
                ...serie,
                Langue: serie.Langue || serie.language || ""
            }));

            setSeries([
                ...seriesLocales,
                ...seriesNormalisees
            ]);

            grnrefil();

            appliquerFiltres();

        } catch (error) {

            console.error("Erreur de chargement :", error);

            notify("Erreur lors du chargement des séries");
        }
    }

    recherche.addEventListener("input", () => {
        appliquerFiltres();
    });

    filtreGenre.addEventListener("change", () => {
        appliquerFiltres();
    });

    filtreLangue.addEventListener("change", () => {
        appliquerFiltres();
    });

    boutonReset.addEventListener("click", () => {

        recherche.value = "";
        filtreGenre.value = "";
        filtreLangue.value = "";

        appliquerFiltres();
    });
    

    initForm();

    fetchData();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}
