import { recupererFilm } from "./api.js";

const titre = document.querySelector("#titre");
const poster = document.querySelector("#poster");
const resume = document.querySelector("#resume");
const genre = document.querySelector("#genre");
const acteurs = document.querySelector("#acteurs");
const notes = document.querySelector("#notes");
const dvd = document.querySelector("#dvd");

const mois = {
    Jan: "01",
    Feb: "02",
    Mar: "03",
    Apr: "04",
    May: "05",
    Jun: "06",
    Jul: "07",
    Aug: "08",
    Sep: "09",
    Oct: "10",
    Nov: "11",
    Dec: "12"
};

function formaterDate(date) {
    if (!date || date === "N/A") {
        return "Non disponible";
    }

    const morceaux = date.split(" ");
    return `${morceaux[0]}/${mois[morceaux[1]]}/${morceaux[2]}`;
}

async function afficherFilm() {
    const id = localStorage.getItem("filmId");

    if (id === null) {
        titre.textContent = "Aucun film sélectionné";
        return;
    }

    try {
        const film = await recupererFilm(id, "full");

        if (film.Response === "False") {
            titre.textContent = "Film introuvable";
            return;
        }

        document.title = `Le cinéma ambulant - ${film.Title}`;
        titre.textContent = film.Title;

        if (film.Poster !== "N/A") {
            const image = document.createElement("img");
            image.setAttribute("src", film.Poster);
            image.setAttribute("alt", `Poster de ${film.Title}`);
            poster.appendChild(image);
        }

        resume.textContent = film.Plot;
        genre.textContent = film.Genre;
        acteurs.textContent = film.Actors;

        film.Ratings.forEach((note) => {
            const ligne = document.createElement("li");
            ligne.textContent = `${note.Source} : ${note.Value}`;
            notes.appendChild(ligne);
        });

        dvd.textContent = formaterDate(film.DVD);
    } catch (erreur) {
        titre.textContent = "Erreur lors du chargement du film";
    }
}

afficherFilm();
