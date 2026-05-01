import axios from "axios";
import { TMDB_BASE, API_KEY } from "./constants";

const tmdb = axios.create({
  baseURL: TMDB_BASE,
  params:  { api_key: API_KEY, language: "en-US" },
});

// Trending movies
export const getTrending = (page = 1) =>
  tmdb.get("/trending/movie/week", { params: { page } });

// Popular movies
export const getPopular = (page = 1) =>
  tmdb.get("/movie/popular", { params: { page } });

// Top Rated movies
export const getTopRated = (page = 1) =>
  tmdb.get("/movie/top_rated", { params: { page } });

// Upcoming movies
export const getUpcoming = (page = 1) =>
  tmdb.get("/movie/upcoming", { params: { page } });

// Search movies
export const searchMovies = (query, page = 1) =>
  tmdb.get("/search/movie", { params: { query, page, include_adult: false } });

// Movie detail
export const getMovieDetail = (id) =>
  tmdb.get(`/movie/${id}`, { params: { append_to_response: "credits,videos,similar" } });

// Discover with filters
export const discoverMovies = ({ genre, sort, year, page = 1 }) =>
  tmdb.get("/discover/movie", {
    params: {
      with_genres:           genre || undefined,
      sort_by:               sort  || "popularity.desc",
      primary_release_year:  year  || undefined,
      page,
      include_adult: false,
      vote_count_gte: 100,
    },
  });

// Genre list
export const getGenres = () => tmdb.get("/genre/movie/list");
