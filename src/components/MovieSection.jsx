import { useRef } from "react";

import MovieCard from "./MovieCard";
import "../styles/MovieSection.css";

function MovieSection({ title, movies }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (rowRef.current) {
      rowRef.current.scrollBy({
        left: direction === "left" ? -500 : 500,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="movie-section">
      <div className="section-header">
        <h2>{title}</h2>

        <div className="slider-buttons">
          <button onClick={() => scroll("left")}>❮</button>

          <button onClick={() => scroll("right")}>❯</button>
        </div>
      </div>

      <div className="movie-row" ref={rowRef}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

export default MovieSection;
