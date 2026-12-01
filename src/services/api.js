<<<<<<< HEAD
// Instance Axios unique : tous les appels HTTP de l'application passent par elle.
// `axios` est chargé par le CDN dans index.html.
=======
>>>>>>> eb1a08dbf6b25b4ab87c69f4fa14dfc008b89dc0

const api = axios.create({
    baseURL: "https://seriescope-api.vercel.app/api",
    timeout: 8000,
    headers: {
        "X-Learner": "a.ameziane"
    }
});

<<<<<<< HEAD
/**
 * Transforme une erreur Axios en erreur lisible par l'interface.
 * L'erreur renvoyée porte :
 *   - type    : "annulation" | "timeout" | "reseau" | "http"
 *   - status  : code HTTP (uniquement pour le type "http")
 *   - details : messages par champ (uniquement pour une erreur 400 de validation)
 *   - message : texte en français à afficher à l'utilisateur
 */
export function normaliserErreur(error) {
    const erreur = new Error("Une erreur inattendue est survenue.");
    erreur.type = "http";
    erreur.status = null;
    erreur.details = null;

    // Requête annulée volontairement (nouvelle recherche lancée avant la fin de la précédente).
    if (axios.isCancel(error)) {
        erreur.type = "annulation";
        erreur.message = "Requête annulée.";
        return erreur;
    }

    // Délai de 8 secondes dépassé.
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
        erreur.type = "timeout";
        erreur.message = "Le serveur met trop de temps à répondre. Réessayez dans un instant.";
        return erreur;
    }

    // Aucune réponse reçue : hors ligne, DNS, serveur injoignable.
    if (!error.response) {
        erreur.type = "reseau";
        erreur.message = "Connexion impossible. Vérifiez votre connexion internet.";
        return erreur;
    }

    // Le serveur a répondu avec un code 4xx ou 5xx.
    const { status, data } = error.response;
    const messageServeur = data && typeof data.error === "string" ? data.error : "";

    erreur.status = status;

    if (status === 400) {
        erreur.message = messageServeur || "Données invalides.";
        erreur.details = data && data.details ? data.details : null;
    } else if (status === 404) {
        erreur.message = "Cette série n'existe plus.";
    } else if (status === 409) {
        erreur.message = messageServeur || "Limite atteinte : supprimez des séries avant d'en ajouter.";
    } else if (status >= 500) {
        erreur.message = "Le serveur rencontre un problème. Réessayez plus tard.";
    } else {
        erreur.message = messageServeur || `Erreur inattendue (code ${status}).`;
    }

    return erreur;
}

=======
>>>>>>> eb1a08dbf6b25b4ab87c69f4fa14dfc008b89dc0
export default api;
