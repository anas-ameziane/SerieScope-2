<<<<<<< HEAD
// Formulaire d'ajout et de modification d'une série.

import { getById, create, update } from "../services/serieService.js";
import { notify } from "./notify.js";

// Correspondance entre les champs de l'API et les éléments du formulaire.
const CHAMPS = {
    name: { champ: "nom", erreur: "erreur-nom" },
    language: { champ: "langue", erreur: "erreur-langue" },
    genres: { champ: "genres", erreur: "erreur-genres" },
    summary: { champ: "description", erreur: "erreur-description" }
};

let idEnEdition = null;
let rechargerCatalogue = async () => {};

const parId = id => document.getElementById(id);

/* ---------- Lecture et validation ---------- */

function lireValeurs() {
    const genres = parId("genres").value
        .split(",")
        .map(genre => genre.trim())
        .filter(Boolean);

    return {
        name: parId("nom").value.trim(),
        language: parId("langue").value.trim(),
        genres: [...new Set(genres)],
        summary: parId("description").value.trim()
    };
}

/** Mêmes règles que l'API, pour éviter un aller-retour inutile. */
function valider(valeurs) {
    const erreurs = {};

    if (!valeurs.name) {
        erreurs.name = "Le nom est obligatoire.";
    } else if (valeurs.name.length > 100) {
        erreurs.name = "Le nom ne doit pas dépasser 100 caractères.";
    }

    if (!valeurs.language) {
        erreurs.language = "La langue est obligatoire.";
    } else if (valeurs.language.length > 50) {
        erreurs.language = "La langue ne doit pas dépasser 50 caractères.";
    }

    if (valeurs.genres.length === 0) {
        erreurs.genres = "Indique au moins un genre.";
    } else if (valeurs.genres.length > 10) {
        erreurs.genres = "Indique 10 genres au maximum.";
    } else if (valeurs.genres.some(genre => genre.length > 50)) {
        erreurs.genres = "Un genre ne doit pas dépasser 50 caractères.";
    }

    if (valeurs.summary.length > 5000) {
        erreurs.summary = "La description ne doit pas dépasser 5000 caractères.";
    }

    return erreurs;
}

/**
 * Affiche chaque message près de son champ.
 * Renvoie les messages qui ne correspondent à aucun champ du formulaire.
 */
function afficherErreurs(erreurs) {
    const autres = [];
    let premierInvalide = null;

    for (const [cle, { champ, erreur }] of Object.entries(CHAMPS)) {
        const element = parId(champ);
        const message = erreurs[cle] || "";

        parId(erreur).textContent = message;

        if (message) {
            element.setAttribute("aria-invalid", "true");
            premierInvalide = premierInvalide || element;
        } else {
            element.removeAttribute("aria-invalid");
        }
    }

    for (const [cle, message] of Object.entries(erreurs)) {
        if (!CHAMPS[cle]) {
            autres.push(message);
        }
    }

    if (premierInvalide) {
        premierInvalide.focus();
    }

    return autres;
}

/* ---------- Modes ajout / édition ---------- */

function passerEnModeAjout() {
    idEnEdition = null;

    parId("formulaire-serie").reset();
    parId("serie-id").value = "";
    afficherErreurs({});

    parId("titre-formulaire").textContent = "Ajouter une série";
    parId("bouton-libelle").textContent = "Ajouter la série";
    parId("bouton-icone").className = "fa-solid fa-plus";
    parId("bouton-annuler").hidden = true;
}

function passerEnModeEdition(serie) {
    idEnEdition = serie.id;

    afficherErreurs({});

    parId("serie-id").value = serie.id;
    parId("nom").value = serie.name || "";
    parId("langue").value = serie.language || "";
    parId("genres").value = (serie.genres || []).join(", ");
    parId("description").value = serie.summary || "";

    parId("titre-formulaire").textContent = "Modifier une série";
    parId("bouton-libelle").textContent = "Enregistrer";
    parId("bouton-icone").className = "fa-solid fa-floppy-disk";
    parId("bouton-annuler").hidden = false;

    parId("section-formulaire").scrollIntoView({ behavior: "smooth", block: "start" });
    parId("nom").focus({ preventScroll: true });
}

/** Bouton désactivé et indicateur de chargement pendant l'envoi. */
function indiquerEnvoi(enCours) {
    const bouton = parId("bouton-ajouter");

    bouton.disabled = enCours;
    bouton.setAttribute("aria-busy", String(enCours));
    parId("bouton-annuler").disabled = enCours;

    if (enCours) {
        bouton.dataset.libelle = parId("bouton-libelle").textContent;
        bouton.dataset.icone = parId("bouton-icone").className;

        parId("bouton-libelle").textContent = "Envoi en cours…";
        parId("bouton-icone").className = "fa-solid fa-spinner fa-spin";
    } else if (bouton.dataset.libelle) {
        parId("bouton-libelle").textContent = bouton.dataset.libelle;
        parId("bouton-icone").className = bouton.dataset.icone;

        delete bouton.dataset.libelle;
        delete bouton.dataset.icone;
    }
}

/* ---------- Envoi ---------- */

async function envoyer(event) {
    event.preventDefault();

    const valeurs = lireValeurs();
    const erreurs = valider(valeurs);

    afficherErreurs(erreurs);

    if (Object.keys(erreurs).length > 0) {
        return;
    }

    const enEdition = idEnEdition !== null;

    const donnees = {
        name: valeurs.name,
        language: valeurs.language,
        genres: valeurs.genres,
        summary: valeurs.summary || null
    };

    let succes = false;

    indiquerEnvoi(true);

    try {
        if (enEdition) {
            await update(idEnEdition, donnees);
        } else {
            await create(donnees);
        }

        succes = true;
    } catch (erreur) {
        if (erreur.status === 400 && erreur.details) {
            // Un message par champ invalide, affiché près du champ concerné.
            const autres = afficherErreurs(erreur.details);

            autres.forEach(message => notify(message, "erreur"));
        } else if (erreur.status === 404 && enEdition) {
            // La série a été supprimée entre-temps (autre onglet, autre navigateur).
            notify("Cette série n'existe plus.", "erreur");
            indiquerEnvoi(false);
            passerEnModeAjout();
            await rechargerCatalogue();
        } else {
            notify(erreur.message, "erreur");
        }
    } finally {
        indiquerEnvoi(false);
    }

    if (succes) {
        passerEnModeAjout();
        notify(enEdition ? "Série modifiée." : "Série ajoutée.", "succes");
        await rechargerCatalogue();
    }
}

/* ---------- API du module ---------- */

/**
 * Charge une série depuis le serveur (GET /series/:id) et préremplit le formulaire.
 * On relit la fiche sur le serveur plutôt que dans la carte affichée :
 * elle a pu être modifiée depuis un autre navigateur.
 */
export async function ouvrirEdition(id) {
    try {
        const serie = await getById(id);

        passerEnModeEdition(serie);
    } catch (erreur) {
        if (erreur.status === 404) {
            notify("Cette série n'existe plus.", "erreur");
            passerEnModeAjout();
            await rechargerCatalogue();
        } else {
            notify(erreur.message, "erreur");
        }
    }
}

/** Quitte le mode édition si la série en cours de modification vient d'être supprimée. */
export function annulerEdition(id) {
    if (idEnEdition === id) {
        passerEnModeAjout();
    }
}

/**
 * Branche le formulaire.
 * `apresEnregistrement` est appelé pour recharger le catalogue après chaque opération.
 */
export function initForm({ apresEnregistrement }) {
    rechargerCatalogue = apresEnregistrement;

    parId("formulaire-serie").addEventListener("submit", envoyer);
    parId("bouton-annuler").addEventListener("click", passerEnModeAjout);
}
=======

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

>>>>>>> eb1a08dbf6b25b4ab87c69f4fa14dfc008b89dc0
