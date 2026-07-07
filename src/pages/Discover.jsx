import { useEffect, useState } from "react";

import { discoverMovies } from "../api/tmdb";

import Filters from "../components/Filters";
import MovieCard from "../components/MovieCard";

import "../styles/Discover.css";

function Discover() {
  const [movies, setMovies] = useState([]);

  const [genres, setGenres] = useState([]);

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);

  const [genre, setGenre] = useState("");

  const [rating, setRating] = useState("");

  const [year, setYear] = useState("");

  const [sort, setSort] = useState("popularity.desc");

  useEffect(() => {
    const fetchGenres = async () => {
      const response = await fetch(
        "https://api.themoviedb.org/3/genre/movie/list",
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
            accept: "application/json",
          },
        },
      );

      const data = await response.json();

      setGenres(data.genres);
    };

    fetchGenres();
  }, []);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);

      const data = await discoverMovies({
        genre,

        rating,

        year,

        sort,

        page,
      });

      if (page === 1) {
        setMovies(data.results);
      } else {
        setMovies((prev) => [...prev, ...data.results]);
      }

      setTotalPages(data.total_pages);

      setLoading(false);
    };

    fetchMovies();
  }, [genre, rating, year, sort, page]);

  const resetFilters = () => {
    setGenre("");

    setRating("");

    setYear("");

    setSort("popularity.desc");

    setPage(1);
  };

  return (
    <div className="discover-page">
      <h1>🎬 Discover Movies</h1>

      <Filters
        genres={genres}
        selectedGenre={genre}
        setSelectedGenre={(value) => {
          setGenre(value);
          setPage(1);
        }}
        selectedRating={rating}
        setSelectedRating={(value) => {
          setRating(value);
          setPage(1);
        }}
        selectedYear={year}
        setSelectedYear={(value) => {
          setYear(value);
          setPage(1);
        }}
        sortBy={sort}
        setSortBy={(value) => {
          setSort(value);
          setPage(1);
        }}
      />

      <button className="reset-btn" onClick={resetFilters}>
        Reset Filters
      </button>

      {movies.length === 0 && !loading && (
        <p className="empty-message">No movies found.</p>
      )}

      <div className="discover-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {page < totalPages && (
        <button
          className="load-btn"
          onClick={() => setPage((prev) => prev + 1)}
        >
          Load More
        </button>
      )}

      {loading && <p className="loading-text">Loading movies...</p>}
    </div>
  );
}

export default Discover;
