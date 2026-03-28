const API_KEY = "afe21f8b";
const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(query, page = 1, year = "") {
  let url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}`;

  if (year) {
    url += `&y=${year}`;
  }

  const response = await fetch(url);
  return await response.json();
}

export async function getMovieDetails(imdbID) {
  const response = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`
  );
  return await response.json();
}