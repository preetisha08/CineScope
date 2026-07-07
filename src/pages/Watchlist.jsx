import { useWatchlist } from "../context/WatchlistContext";

import MovieCard from "../components/MovieCard";

import "../styles/Watchlist.css";

function Watchlist() {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  return (
    <div className="watchlist-page">
      <h1>❤️ My Watchlist</h1>

      {watchlist.length === 0 ? (
        <p className="empty-watchlist">Your watchlist is empty.</p>
      ) : (
        <div className="watchlist-grid">
          {watchlist.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              showRemove={true}
              onRemove={removeFromWatchlist}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Watchlist;
