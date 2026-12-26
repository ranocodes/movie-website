const API_KEY = "65a4fcf6a25d0ea54d9b5ec2dcd49fa5";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  return data.results;
};

export const getSearchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
  );
  const data = await response.json();
  return data.results;
};

export const getMovieDetails = async (id) => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&&append_to_response=videos`,
  );
  if (!response.ok) throw new Error("Could not Load this movie");

  return await response.json();
};

export const getGenres = async () => {
  const response = await fetch(
    `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`,
  );
  const data = await response.json();
  return data.genres || [];
};

export const getDiscoverMovies = async (genre, sort) => {
  const today = new Date().toISOString().split("T")[0];
  let url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&sort_by=${sort}&primary_release_date.lte=${today}`;

  if (genre) url += "&vote_count.gte=200";
  const response = await fetch(url);
  const data = await response.json();
  return data.results;
};
