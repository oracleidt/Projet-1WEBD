import { API_KEY } from "./config.js";

const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

export async function rechercherFilms(titre, page, annee) {
    let url = `${API_URL}&type=movie&s=${titre}&page=${page}`;

    if (annee) {
        url = url + `&y=${annee}`;
    }

    const reponse = await fetch(url);
    const donnees = await reponse.json();
    return donnees;
}

export async function recupererFilm(id, resume) {
    const reponse = await fetch(`${API_URL}&i=${id}&plot=${resume}`);
    const donnees = await reponse.json();
    return donnees;
}
