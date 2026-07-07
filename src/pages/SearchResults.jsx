import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { searchMovies } from "../api/tmdb";

import useInfiniteScroll from "../hooks/useInfiniteScroll";

import MovieCard from "../components/MovieCard";

import "../styles/SearchResults.css";

function SearchResults() {
  const [searchParams] = useSearchParams();

  const query = searchParams.get("query");

  const [movies, setMovies] = useState([]);

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);

  const fetchMovies = useCallback(async () => {
    if (!query || page > totalPages) return;

    setLoading(true);

    try {
      const data = await searchMovies(query, page);

      setMovies((prev) => [...prev, ...data.results]);

      setTotalPages(data.total_pages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [query, page, totalPages]);

  useEffect(() => {
    setMovies([]);

    setPage(1);

    setTotalPages(1);
  }, [query]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  const loadMore = useCallback(() => {
    if (!loading && page < totalPages) {
      setPage((prev) => prev + 1);
    }
  }, [loading, page, totalPages]);

  useInfiniteScroll(loadMore, loading);

  return (
    <div className="search-page">
      <h1>Search Results</h1>

      <p className="search-query">"{query}"</p>

      <div className="search-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {loading && <div className="search-status">Loading more movies...</div>}

      {!loading && movies.length === 0 && (
        <div className="search-status">No movies found.</div>
      )}
    </div>
  );
}

export default SearchResults;
