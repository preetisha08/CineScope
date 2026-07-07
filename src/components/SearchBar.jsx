import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getSearchSuggestions } from "../api/tmdb";

import "../styles/SearchBar.css";

function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const results = await getSearchSuggestions(query);

        setSuggestions(results);
      } catch (error) {
        console.log(error);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSearch = () => {
    if (!query.trim()) return;

    navigate(`/search?query=${encodeURIComponent(query)}`);

    setSuggestions([]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const selectMovie = (movie) => {
    navigate(`/movie/${movie.id}`);

    setQuery("");
    setSuggestions([]);
  };

  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        {query && (
          <button
            className="clear-search"
            onClick={() => {
              setQuery("");
              setSuggestions([]);
            }}
          >
            ✕
          </button>
        )}
      </div>

      {suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map((movie) => (
            <div
              className="suggestion-item"
              key={movie.id}
              onClick={() => selectMovie(movie)}
            >
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w92${movie.poster_path}`
                    : "https://via.placeholder.com/50"
                }
                alt={movie.title}
              />

              <span>{movie.title}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
