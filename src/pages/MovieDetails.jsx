import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../api/tmdb";
import CastCard from "../components/CastCard";
import MovieSection from "../components/MovieSection";
import "../styles/MovieDetails.css";
import { useWatchlist } from "../context/WatchlistContext";
import { useRecentlyViewed } from "../context/RecentlyViewedContext";

function MovieDetails() {
  const { id } = useParams();

  const { addToRecentlyViewed } = useRecentlyViewed();

  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const data = await getMovieDetails(id);

      setMovie(data);

      addToRecentlyViewed(data);
    };

    fetchMovie();
  }, [id, addToRecentlyViewed]);

  if (!movie) {
    return <div className="loading">Loading movie...</div>;
  }

  const trailer = movie.videos?.results?.find(
    (video) => video.type === "Trailer" && video.site === "YouTube",
  );

  return (
    <div
      className="details-page"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
      }}
    >
      <div className="details-overlay">
        <div className="details-container">
          <img
            className="details-poster"
            src={
              movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : "https://via.placeholder.com/500x750"
            }
            alt={movie.title}
          />

          <div className="details-info">
            <h1>{movie.title}</h1>

            <div className="movie-meta">
              <span>⭐ {movie.vote_average?.toFixed(1)}</span>

              <span>📅 {movie.release_date?.split("-")[0]}</span>

              <span>⏱ {movie.runtime || "N/A"} min</span>
            </div>

            <div className="genres">
              {movie.genres?.map((genre) => (
                <span key={genre.id}>{genre.name}</span>
              ))}
            </div>

            <p className="overview">{movie.overview}</p>

            <div className="action-buttons">
              {trailer && (
                <a
                  className="trailer-btn"
                  href={`https://youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  ▶ Watch Trailer
                </a>
              )}

              <button
                className="watchlist-btn"
                onClick={() =>
                  isInWatchlist(movie.id)
                    ? removeFromWatchlist(movie.id)
                    : addToWatchlist(movie)
                }
              >
                {isInWatchlist(movie.id)
                  ? "✓ Added to Watchlist"
                  : "❤️ Add to Watchlist"}
              </button>
            </div>
          </div>
        </div>

        <section className="cast-section">
          <h2>🎭 Top Cast</h2>

          <div className="cast-row">
            {movie.credits?.cast?.slice(0, 8).map((actor) => (
              <CastCard key={actor.id} actor={actor} />
            ))}
          </div>
        </section>

        {movie.recommendations?.results?.length > 0 && (
          <MovieSection
            title="🍿 Similar Movies"
            movies={movie.recommendations.results.slice(0, 10)}
          />
        )}
      </div>
    </div>
  );
}

export default MovieDetails;
