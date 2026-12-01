<<<<<<< HEAD
// Point d'entrée : écouteurs d'événements et enchaînement service → état → rendu.

import { getAll, remove } from "./services/serieService.js";

import {
    state,
    setSeries,
    setOptions,
    setCriteres,
    restaurerCriteres,
    criteresActifs,
    trouverSerie
} from "./data/store.js";

import { afficherSeries, afficherMessageCatalogue } from "./ui/cards.js";

import {
    remplirFiltres,
    lireCriteres,
    afficherCriteres,
    viderCriteres
} from "./ui/filters.js";

import { initForm, ouvrirEdition, annulerEdition } from "./ui/form.js";
import { notify, confirmer } from "./ui/notify.js";

const DELAI_RECHERCHE = 300;

let requeteEnCours = null;   // AbortController de la dernière recherche
let minuterieRecherche = null;

/* ---------- Chargement ---------- */

function annulerRecherchePrecedente() {
    if (requeteEnCours) {
        requeteEnCours.abort();
    }

    requeteEnCours = new AbortController();

    return requeteEnCours.signal;
}

/**
 * Recherche et filtres côté serveur : envoie les critères actifs à GET /series
 * et affiche exactement ce que le serveur renvoie.
 */
async function chargerCatalogue() {
    const signal = annulerRecherchePrecedente();

    afficherMessageCatalogue("Chargement des séries…", "chargement");

    try {
        const series = await getAll(state.criteres, { signal });

        setSeries(series);
        afficherSeries(series);
        afficherMessageCatalogue("");
    } catch (erreur) {
        // Une requête annulée a été remplacée par une plus récente : rien à signaler.
        if (erreur.type === "annulation") {
            return;
        }

        afficherMessageCatalogue("Le catalogue n'a pas pu être chargé.", "erreur");
        notify(erreur.message, "erreur");
    }
}

/**
 * Recharge tout depuis le serveur : listes de genres et de langues, puis catalogue.
 * Appelé au démarrage et après chaque ajout, modification ou suppression.
 */
async function toutRecharger() {
    afficherMessageCatalogue("Chargement des séries…", "chargement");

    try {
        // Catalogue complet (sans paramètre) : sert à construire les listes sans doublons.
        // Cette requête n'est pas annulable : les listes doivent toujours être mises à jour.
        const toutes = await getAll();

        setOptions(toutes);
        remplirFiltres(state.genres, state.langues);

        // Un genre ou une langue qui n'existe plus est retiré des critères.
        setCriteres(lireCriteres());

        if (criteresActifs()) {
            await chargerCatalogue();
            return;
        }

        // Aucun critère : la réponse complète est déjà le catalogue à afficher.
        annulerRecherchePrecedente();
        setSeries(toutes);
        afficherSeries(toutes);
        afficherMessageCatalogue("");
    } catch (erreur) {
        if (erreur.type === "annulation") {
            return;
        }

        afficherMessageCatalogue("Le catalogue n'a pas pu être chargé.", "erreur");
        notify(erreur.message, "erreur");
    }
}

/* ---------- Recherche et filtres ---------- */

function appliquerCriteres() {
    clearTimeout(minuterieRecherche);

    setCriteres(lireCriteres());
    chargerCatalogue();
}

/** Recherche différée : on attend 300 ms après la dernière frappe avant d'interroger le serveur. */
function appliquerCriteresEnDiffere() {
    clearTimeout(minuterieRecherche);

    minuterieRecherche = setTimeout(appliquerCriteres, DELAI_RECHERCHE);
}

function reinitialiserCriteres() {
    viderCriteres();
    appliquerCriteres();
}

/* ---------- Suppression ---------- */

async function supprimerSerie(id, bouton) {
    const serie = trouverSerie(id);
    const titre = serie ? serie.name : "cette série";

    const confirme = await confirmer({
        titre: "Supprimer la série",
        message: `Voulez-vous vraiment supprimer « ${titre} » ? Cette action est définitive.`,
        libelle: "Supprimer"
    });

    if (!confirme) {
        return;
    }

    bouton.disabled = true;

    try {
        await remove(id);

        annulerEdition(id);
        await toutRecharger();
    } catch (erreur) {
        notify(erreur.message, "erreur");

        if (erreur.status === 404) {
            // Déjà supprimée ailleurs : on resynchronise l'affichage avec le serveur.
            annulerEdition(id);
            await toutRecharger();
        } else {
            // Échec : la carte reste affichée et le bouton redevient utilisable.
            bouton.disabled = false;
        }
    }
}

/* ---------- Actions des cartes ---------- */

async function gererClicCarte(event) {
    const bouton = event.target.closest("button[data-action]");

    if (!bouton) {
        return;
    }

    const id = Number(bouton.dataset.id);

    if (bouton.dataset.action === "supprimer") {
        await supprimerSerie(id, bouton);
    }

    if (bouton.dataset.action === "modifier") {
        bouton.disabled = true;
        await ouvrirEdition(id);
        bouton.disabled = false;
    }
}

/* ---------- Démarrage ---------- */

function initApp() {
=======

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

>>>>>>> eb1a08dbf6b25b4ab87c69f4fa14dfc008b89dc0
    const recherche = document.getElementById("recherche");
    const filtreGenre = document.getElementById("filtre-genre");
    const filtreLangue = document.getElementById("filtre-langue");
    const boutonReset = document.getElementById("reinitialiser-filtres");
<<<<<<< HEAD
    const cartes = document.getElementById("ticketList");

    // Critères de la visite précédente, restaurés depuis le LocalStorage.
    afficherCriteres(restaurerCriteres());

    recherche.addEventListener("input", appliquerCriteresEnDiffere);
    filtreGenre.addEventListener("change", appliquerCriteres);
    filtreLangue.addEventListener("change", appliquerCriteres);
    boutonReset.addEventListener("click", reinitialiserCriteres);
    cartes.addEventListener("click", gererClicCarte);

    initForm({ apresEnregistrement: toutRecharger });

    toutRecharger();
=======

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
>>>>>>> eb1a08dbf6b25b4ab87c69f4fa14dfc008b89dc0
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}
