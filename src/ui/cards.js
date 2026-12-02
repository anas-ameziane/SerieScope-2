// Rendu du catalogue : cartes, total, état vide et message de chargement.

// Animation du loader : cinq points qui montent et descendent en vague.
document.querySelectorAll("#loader span").forEach((point, index) => {
    point.animate(
        [
            { transform: "translateY(-1.25rem)" },
            { transform: "translateY(1.25rem)" },
            { transform: "translateY(-1.25rem)" }
        ],
        {
            duration: 1200,
            delay: index * 150,
            iterations: Infinity,
            easing: "ease-in-out"
        }
    );
});

const CLASSES_BOUTON =
    "h-9 px-3 rounded-lg border text-xs font-bold flex items-center gap-2 transition-colors " +
    "focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed";

function creerBouton({ action, id, texte, nomAccessible, icone, classes }) {
    const bouton = document.createElement("button");
    const pictogramme = document.createElement("i");

    bouton.type = "button";
    bouton.dataset.action = action;
    bouton.dataset.id = id;
    bouton.setAttribute("aria-label", nomAccessible);
    bouton.className = `${CLASSES_BOUTON} ${classes}`;

    pictogramme.className = icone;
    pictogramme.setAttribute("aria-hidden", "true");

    bouton.append(pictogramme, texte);

    return bouton;
}

function creerCarte(serie) {
    const carte = document.createElement("article");
    const titre = document.createElement("h3");
    const langue = document.createElement("span");
    const genres = document.createElement("div");
    const resume = document.createElement("p");
    const actions = document.createElement("div");

    carte.className =
        "bg-[#18181b] border border-gray-800 rounded-2xl overflow-hidden shadow-lg flex flex-col p-4 gap-3";

    if (serie.image && serie.image.medium) {
        const image = document.createElement("img");

        image.src = serie.image.medium;
        image.alt = `Affiche de ${serie.name}`;
        image.loading = "lazy";
        image.className = "w-full h-48 object-cover rounded-xl";

        carte.appendChild(image);
    }

    titre.textContent = serie.name;
    titre.className = "text-xl font-bold text-white tracking-tight";

    langue.textContent = serie.language || "Langue inconnue";
    langue.className = "text-xs text-blue-400 font-semibold";

    genres.className = "flex flex-wrap gap-1.5";

    (serie.genres || []).forEach(genre => {
        const pastille = document.createElement("span");

        pastille.textContent = genre;
        pastille.className =
            "bg-gray-800 text-gray-300 text-xs px-2.5 py-1 rounded-full border border-gray-700";

        genres.appendChild(pastille);
    });

    // textContent et non innerHTML : le résumé est du texte, jamais du HTML exécuté.
    resume.textContent = serie.summary || "";
    resume.className = "text-sm text-gray-400 line-clamp-3";

    actions.className = "flex gap-2 mt-auto pt-2";

    actions.append(
        creerBouton({
            action: "modifier",
            id: serie.id,
            texte: "Modifier",
            nomAccessible: `Modifier ${serie.name}`,
            icone: "fa-solid fa-pen",
            classes: "border-gray-700 text-gray-200 hover:bg-gray-800 focus:ring-blue-500/40"
        }),
        creerBouton({
            action: "supprimer",
            id: serie.id,
            texte: "Supprimer",
            nomAccessible: `Supprimer ${serie.name}`,
            icone: "fa-solid fa-trash",
            classes: "border-red-400/40 text-red-400 hover:bg-red-400/10 focus:ring-red-400/40"
        })
    );

    carte.append(titre, langue, genres, resume, actions);

    return carte;
}

/** Affiche les séries reçues du serveur, ou l'état vide si le tableau est vide. */
export function afficherSeries(series) {
    const conteneur = document.getElementById("ticketList");
    const etatVide = document.getElementById("etat-vide");
    const total = document.getElementById("total");

    conteneur.replaceChildren(...series.map(creerCarte));

    total.textContent = `Total de séries : ${series.length}`;
    etatVide.hidden = series.length > 0;
}

/**
 * Message du catalogue (chargement ou échec de chargement).
 * Il est distinct des notifications de succès et d'erreur (voir notify.js).
 */
export function afficherMessageCatalogue(texte = "", type = "info") {
    const message = document.getElementById("message-catalogue");

    message.textContent = texte;
    message.className =
        "text-sm font-medium " + (type === "erreur" ? "text-red-400" : "text-gray-400");

    document.getElementById("ticketList").setAttribute(
        "aria-busy",
        type === "chargement" ? "true" : "false"
    );

    // Le loader n'est visible que pendant un chargement.
    const loader = document.getElementById("loader");

    if (loader) {
        loader.hidden = type !== "chargement";
    }
}
