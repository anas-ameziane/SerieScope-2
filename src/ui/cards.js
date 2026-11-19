
export function afficherSeries(donnees) {
    const Cartes = document.getElementById("ticketList");
    const Vide = document.getElementById("etat-vide");

    Cartes.replaceChildren();

    document.getElementById("total").textContent =
        "Total de séries : " + donnees.length;

    if (donnees.length === 0) {
        Vide.hidden = false;
        return;
    }

    Vide.hidden = true;

    for (let i = 0; i < donnees.length; i++) {
        const serie = donnees[i];

        const card = document.createElement("article");
        const imageContainer = document.createElement("div");
        const titre = document.createElement("h3");
        const langue = document.createElement("span");
        const genresContainer = document.createElement("div");
        const description = document.createElement("p");
        const delbtn = document.createElement("button");
        const modbtn = document.createElement("button");

        delbtn.textContent = "Supprimer";
        modbtn.textContent = "Modifier";
        delbtn.className = " bg-red-400 border border-red-300 rounded-md px-4 py-2 hover:bg-red-500";
        modbtn.className = "bg-blue-400 border border-blue-300 rounded-md px-4 py-2 hover:bg-blue-500 ";

        card.className = "bg-[#18181b] border border-gray-800 rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between p-4 space-y-4";

        card.style.transition = "transform 0.3s ease";

        card.style.transition = "transform 0.3s ease";
        card.style.position = "relative";

        card.addEventListener("mouseenter", () => {
            card.style.transform = "scale(1.05)";
            card.style.zIndex = "10";
            card.append(delbtn, modbtn);
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "scale(1)";
            card.style.zIndex = "1";
            delbtn.remove();
            modbtn.remove();
        });
        if (serie.image?.medium) {
            const image = document.createElement("img");

            image.src = serie.image.medium;
            image.alt = serie.name;
            image.className =
                "w-full h-48 object-cover rounded-xl mb-3";

            imageContainer.appendChild(image);
        }

        titre.textContent = serie.name;
        titre.className =
            "text-xl font-bold text-white tracking-tight";

        langue.textContent = serie.Langue || "Langue inconnue";
        langue.className =
            "text-xs text-blue-400 font-semibold";

        genresContainer.className =
            "flex flex-wrap gap-1.5";

        (serie.genres || []).forEach(genre => {
            const span = document.createElement("span");

            span.textContent = genre;
            span.className =
                "bg-gray-800 text-gray-300 text-xs px-2.5 py-1 rounded-full border border-gray-700";

            genresContainer.appendChild(span);
        });

        description.className =
            "text-sm text-gray-400 line-clamp-3";

        description.innerHTML = serie.summary ?? "";

        card.append(
            imageContainer,
            titre,
            langue,
            genresContainer,
            description
        );

        Cartes.appendChild(card);
    }
}
