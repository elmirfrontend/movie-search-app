import { searchMovies } from "./api.js";
import { getFavorites, saveFavorites } from "./storage.js";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const results = document.getElementById("results");
const favoritesDiv = document.getElementById("favorites");

let favorites = getFavorites();
let lastMovies = [];

searchBtn.addEventListener("click", async () => {
  const query = searchInput.value;
  lastMovies = await searchMovies(query);
  renderMovies(lastMovies);
});

function renderMovies(movies) {
  results.innerHTML = "";
  movies.forEach((movie) => {
    results.innerHTML += `
      <div class="movie-card">
        <img src="${movie.Poster}" alt="${movie.Title}">
        <div class="movie-info">
          <h3>${movie.Title}</h3>
          <p>${movie.Year}</p>
          <button class="fav-btn" onclick="addFavorite('${movie.imdbID}')">❤️ Sevimli</button>
        </div>
      </div>
    `;
  });
}

window.removeFavorite = function(imdbID) {

    favorites = favorites.filter(function(movie) {
        return movie.imdbID !== imdbID;
    });

    saveFavorites(favorites);

    renderFavorites();

}

window.addFavorite = function(imdbID) {
  const already = favorites.find(function(f) {
    return f.imdbID === imdbID;
  });

  if (already !== undefined) {
    alert("Bu film artıq sevimlilərdədir!");
  } else {
    const movie = lastMovies.find(m => m.imdbID === imdbID);
    favorites.push(movie);
    saveFavorites(favorites);
    renderFavorites();
  }
}

function renderFavorites() {
  favoritesDiv.innerHTML = "";
  favorites.forEach((movie) => {
    favoritesDiv.innerHTML += `
      <div class="movie-card">
        <img src="${movie.Poster}" alt="${movie.Title}">
        <div class="movie-info">
          <h3>${movie.Title}</h3>
          <p>${movie.Year}</p>
           <button class="delete-btn"
          onclick="removeFavorite('${movie.imdbID}')">
      🗑 Sil
  </button>
        </div>
      </div>
    `;
  });
}

renderFavorites();