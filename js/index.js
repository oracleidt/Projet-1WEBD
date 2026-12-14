// par Adam D. et Boubacar B. D.
import { rechercherFilms, recupererFilm } from "./api.js";
import { creerCarte } from "./carte.js";

const films = document.querySelector("#films");
const boutonChargerPlus = document.querySelector("#charger-plus");

const filmsTendances = ["tt15239678", "tt6263850", "tt22022452", "tt9218128", "tt1262426"];

let page = 0;

async function afficherTendances() {
    try {
        for (let i = 0; i < filmsTendances.length; i++) {
            const film = await recupererFilm(filmsTendances[i], "short");

            if (film.Response === "True") {
                creerCarte(film, films);
            }
        }
    } catch (erreur) {
        films.textContent = "Erreur lors du chargement des films";
    }
}

async function chargerFilms2024() {
    page = page + 1;

    try {
        const donnees = await rechercherFilms("love", page, 2024);

        if (donnees.Response === "False") {
            boutonChargerPlus.style.display = "none";
            return;
        }

        donnees.Search.forEach((film) => {
            creerCarte(film, films);
        });

        if (page * 10 >= donnees.totalResults) {
            boutonChargerPlus.style.display = "none";
        }
    } catch (erreur) {
        boutonChargerPlus.textContent = "Erreur, réessayer";
        page = page - 1;
    }
}

boutonChargerPlus.addEventListener("click", chargerFilms2024);

afficherTendances();
