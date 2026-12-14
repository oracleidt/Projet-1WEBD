export function creerCarte(film, conteneur) {
    const carte = document.createElement("div");
    carte.classList.add("film");

    if (film.Poster !== "N/A") {
        const poster = document.createElement("img");
        poster.setAttribute("src", film.Poster);
        poster.setAttribute("alt", `Poster de ${film.Title}`);
        carte.appendChild(poster);
    }

    const titre = document.createElement("h3");
    titre.textContent = film.Title;
    carte.appendChild(titre);

    if (film.Plot) {
        const resume = document.createElement("p");
        resume.textContent = film.Plot;
        carte.appendChild(resume);
    }

    const lien = document.createElement("a");
    lien.setAttribute("href", "movie.html");
    lien.textContent = "En savoir plus";
    lien.addEventListener("click", () => {
        localStorage.setItem("filmId", film.imdbID);
    });
    carte.appendChild(lien);

    conteneur.appendChild(carte);
}
