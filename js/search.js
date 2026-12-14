import { rechercherFilms } from "./api.js";
import { creerCarte } from "./carte.js";

const champRecherche = document.querySelector("#recherche");
const resultats = document.querySelector("#resultats");
const boutonChargerPlus = document.querySelector("#charger-plus");

let page = 1;

boutonChargerPlus.style.display = "none";

async function afficherResultats() {
    const titre = champRecherche.value;

    if (titre === "") {
        resultats.innerHTML = "";
        boutonChargerPlus.style.display = "none";
        return;
    }

    try {
        const donnees = await rechercherFilms(titre, page, "");

        if (titre !== champRecherche.value) {
            return;
        }

        if (page === 1) {
            resultats.innerHTML = "";
        }

        if (donnees.Response === "False") {
            resultats.textContent = "Aucun film trouvé";
            boutonChargerPlus.style.display = "none";
            return;
        }

        donnees.Search.forEach((film) => {
            creerCarte(film, resultats);
        });

        if (page * 10 < donnees.totalResults) {
            boutonChargerPlus.style.display = "block";
        } else {
            boutonChargerPlus.style.display = "none";
        }
    } catch (erreur) {
        resultats.textContent = "Erreur lors de la recherche";
    }
}

function nouvelleRecherche() {
    page = 1;
    afficherResultats();
}

function chargerPlus() {
    page = page + 1;
    afficherResultats();
}

champRecherche.addEventListener("input", nouvelleRecherche);
boutonChargerPlus.addEventListener("click", chargerPlus);
