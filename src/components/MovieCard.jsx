import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/MovieCard.css";

function MovieCard({ movie, showRemove = false, onRemove }) {
  const navigate = useNavigate();

  const [imageError, setImageError] = useState(false);

  const poster =
    !imageError && movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "https://placehold.co/500x750/17141f/ffffff?text=No+Poster";

  return (
    <div className="movie-card">
      <div
        className="poster-wrapper"
        onClick={() => navigate(`/movie/${movie.id}`)}
      >
        <img
          src={poster}
          alt={movie.title}
          loading="lazy"
          onError={() => setImageError(true)}
        />

        <div className="rating-badge">
          ⭐ {movie.vote_average?.toFixed(1) || "N/A"}
        </div>
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>

        <p>{movie.release_date?.split("-")[0] || "Unknown"}</p>

        {showRemove && (
          <button className="remove-btn" onClick={() => onRemove(movie.id)}>
            Remove
          </button>
        )}
      </div>
    </div>
  );
}

export default MovieCard;
