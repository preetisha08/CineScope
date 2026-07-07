import axios from "axios";

const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    accept: "application/json",
  },
});

export const getPopularMovies = async (page = 1) => {
  const response = await tmdb.get("/movie/popular", {
    params: { page },
  });

  return response.data;
};

export const getTrendingMovies = async (page = 1) => {
  const response = await tmdb.get("/trending/movie/week", {
    params: { page },
  });

  return response.data;
};

export const getTopRatedMovies = async (page = 1) => {
  const response = await tmdb.get("/movie/top_rated", {
    params: { page },
  });

  return response.data;
};

export const getUpcomingMovies = async (page = 1) => {
  const response = await tmdb.get("/movie/upcoming", {
    params: { page },
  });

  return response.data;
};

export const getBollywoodMovies = async () => {
  const response = await tmdb.get("/discover/movie", {
    params: {
      with_original_language: "hi",
      sort_by: "popularity.desc",
      page: 1,
    },
  });

  return response.data;
};

export const getTeluguMovies = async () => {
  const response = await tmdb.get("/discover/movie", {
    params: {
      with_original_language: "te",
      sort_by: "popularity.desc",
      page: 1,
    },
  });

  return response.data;
};

export const getTamilMovies = async () => {
  const response = await tmdb.get("/discover/movie", {
    params: {
      with_original_language: "ta",
      sort_by: "popularity.desc",
      page: 1,
    },
  });

  return response.data;
};

export const getAnimeMovies = async () => {
  const response = await tmdb.get("/discover/movie", {
    params: {
      with_genres: 16,
      with_original_language: "ja",
      sort_by: "popularity.desc",
      page: 1,
    },
  });

  return response.data;
};

export const getKidsMovies = async () => {
  const response = await tmdb.get("/discover/movie", {
    params: {
      with_genres: 10751,
      sort_by: "popularity.desc",
      page: 1,
    },
  });

  return response.data;
};

export const getSearchSuggestions = async (query) => {
  const response = await tmdb.get("/search/movie", {
    params: {
      query,
      page: 1,
    },
  });

  return response.data.results.slice(0, 5);
};

export const searchMovies = async (query, page = 1) => {
  const response = await tmdb.get("/search/movie", {
    params: {
      query,
      page,
    },
  });

  return response.data;
};

export const discoverMovies = async ({
  genre = "",
  rating = "",
  year = "",
  sort = "popularity.desc",
  page = 1,
}) => {
  const response = await tmdb.get("/discover/movie", {
    params: {
      with_genres: genre || undefined,
      "vote_average.gte": rating || undefined,
      primary_release_year: year || undefined,
      sort_by: sort,
      page,
    },
  });

  return response.data;
};

export const getMovieDetails = async (id) => {
  const response = await tmdb.get(`/movie/${id}`, {
    params: {
      append_to_response: "credits,videos,recommendations",
    },
  });

  return response.data;
};

export default tmdb;
