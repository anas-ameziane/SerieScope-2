<<<<<<< HEAD
// Notifications de succès et d'erreur, et modale de confirmation.

const DUREE_AFFICHAGE = 5000;

/**
 * Affiche une notification temporaire.
 * type : "succes" ou "erreur".
 */
export function notify(message, type = "succes") {
    const zone = document.getElementById("notifications");
    const notification = document.createElement("div");
    const icone = document.createElement("i");
    const texte = document.createElement("span");
    const estErreur = type === "erreur";

    // Une erreur est annoncée immédiatement par les lecteurs d'écran, un succès poliment.
    notification.setAttribute("role", estErreur ? "alert" : "status");
    notification.className =
        "flex items-center gap-3 px-4 py-3 rounded-lg border shadow-xl text-sm font-medium bg-[#18181b] " +
        (estErreur ? "border-red-400 text-red-400" : "border-green-400 text-green-400");

    icone.className = estErreur ? "fa-solid fa-circle-exclamation" : "fa-solid fa-circle-check";
    icone.setAttribute("aria-hidden", "true");

    texte.textContent = message;

    notification.append(icone, texte);
    zone.appendChild(notification);

    setTimeout(() => notification.remove(), DUREE_AFFICHAGE);
}

/**
 * Demande une confirmation dans une modale accessible.
 * L'élément <dialog> ouvert avec showModal() garde le focus à l'intérieur
 * et se ferme avec la touche Échap.
 * Renvoie une promesse : true si l'utilisateur confirme, false sinon.
 */
export function confirmer({ titre, message, libelle = "Confirmer" }) {
    const modale = document.getElementById("modale-confirmation");
    const boutonConfirmer = document.getElementById("modale-confirmer");
    const boutonAnnuler = document.getElementById("modale-annuler");

    document.getElementById("modale-titre").textContent = titre;
    document.getElementById("modale-message").textContent = message;
    boutonConfirmer.textContent = libelle;

    return new Promise(resolve => {
        const confirmerChoix = () => modale.close("confirmer");
        const annulerChoix = () => modale.close("annuler");

        const terminer = () => {
            boutonConfirmer.removeEventListener("click", confirmerChoix);
            boutonAnnuler.removeEventListener("click", annulerChoix);

            resolve(modale.returnValue === "confirmer");
        };

        boutonConfirmer.addEventListener("click", confirmerChoix);
        boutonAnnuler.addEventListener("click", annulerChoix);
        modale.addEventListener("close", terminer, { once: true });

        modale.returnValue = "";
        modale.showModal();

        // Le focus part sur « Annuler » : une validation par erreur ne supprime rien.
        boutonAnnuler.focus();
    });
=======

export function notify(message) {
    alert(message);
>>>>>>> eb1a08dbf6b25b4ab87c69f4fa14dfc008b89dc0
}
