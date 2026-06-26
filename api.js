const API_KEY = "3e88cbcf";
const BASE_URL = "https://www.omdbapi.com";

export async function searchMovies(query) {
  try {
    const response = await fetch(`${BASE_URL}?s=${query}&apikey=${API_KEY}`);
    const data = await response.json();

    if (data.Response === "True") {
      return data.Search;
    } else {
      return [];
    }

  } catch (error) {
    console.log("Xəta:", error.message);
    return [];
  }
}