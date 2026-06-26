export function getFavorites() {
  if (localStorage.getItem("favorites") !== null) {
    return JSON.parse(localStorage.getItem("favorites"));
  } else {
    return [];
  }
}

export function saveFavorites(favorites) {
 localStorage.setItem("favorites", JSON.stringify(favorites))
}